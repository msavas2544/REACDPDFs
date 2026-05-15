import { PDFDocument, PDFPage, rgb, degrees, StandardFonts } from 'pdf-lib';

/**
 * Merges multiple PDFs into one
 */
export async function mergePdfs(pdfUris: string[]): Promise<Uint8Array> {
  const mergedPdf = await PDFDocument.create();

  for (const uri of pdfUris) {
     const response = await fetch(uri);
     const pdfBytes = await response.arrayBuffer();
     const pdf = await PDFDocument.load(pdfBytes);
     const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
     copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  return await mergedPdf.save();
}

/**
 * Splits a PDF, extracting specific pagges
 * @param pdfUri Source PDF URI
 * @param pageIndices Array of 0-based page indices to keep
 */
export async function splitPdf(pdfUri: string, pageIndices: number[]): Promise<Uint8Array> {
    const response = await fetch(pdfUri);
    const pdfBytes = await response.arrayBuffer();
    const srcPdf = await PDFDocument.load(pdfBytes);
    
    const newPdf = await PDFDocument.create();
    
    // Sort indices to be safe, or allow reordering? 
    // Usually split implies extracing specific pages. 
    // If we want to allow reordering, we just map over indices.
    const copiedPages = await newPdf.copyPages(srcPdf, pageIndices);
    copiedPages.forEach(page => newPdf.addPage(page));
    
    return await newPdf.save();
}

/**
 * Gets page count of a PDF
 */
export async function getPdfPageCount(pdfUri: string): Promise<number> {
    const response = await fetch(pdfUri);
    const pdfBytes = await response.arrayBuffer();
    const pdf = await PDFDocument.load(pdfBytes);
    return pdf.getPageCount();
}

/**
 * Converts images (JPG/PNG) to PDF
 */
export async function imagesToPdf(imageUris: string[]): Promise<Uint8Array> {
    const pdfDoc = await PDFDocument.create();

    for (const uri of imageUris) {
        const response = await fetch(uri);
        const imageBytes = await response.arrayBuffer();
        
        // Guess type from URI or header, but pdf-lib embedJpg/embedPng throws if wrong.
        // We can try one then the other or check extension.
        // Simple heuristic based on extension or try/catch.
        
        let image;
        try {
            if (uri.toLowerCase().endsWith('.png')) {
                 image = await pdfDoc.embedPng(imageBytes);
            } else {
                 image = await pdfDoc.embedJpg(imageBytes);
            }
        } catch (e) {
            // Fallback: try the other format
             try {
                image = await pdfDoc.embedPng(imageBytes);
             } catch(e2) {
                image = await pdfDoc.embedJpg(imageBytes);
             }
        }

        if (image) {
            const page = pdfDoc.addPage();
            const { width, height } = image.scale(1);
            
            // Scale image to fit page or set page size to image size?
            // Usually setting page size to image size is best for "Image to PDF"
            page.setSize(width, height);
            page.drawImage(image, {
                x: 0,
                y: 0,
                width,
                height,
            });
        }
    }

    return await pdfDoc.save();
}

/**
 * Rotates all pages in a PDF
 */
export async function rotatePdf(pdfUri: string, rotationDegrees: 90 | 180 | 270): Promise<Uint8Array> {
    const response = await fetch(pdfUri);
    const pdfBytes = await response.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    
    const pages = pdfDoc.getPages();
    pages.forEach(page => {
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotationDegrees));
    });
    
    return await pdfDoc.save();
}

/**
 * Adds watermark text to all pages
 */
export async function addWatermark(pdfUri: string, watermarkText: string): Promise<Uint8Array> {
    const response = await fetch(pdfUri);
    const pdfBytes = await response.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    
    const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const pages = pdfDoc.getPages();
    
    pages.forEach(page => {
        const { width, height } = page.getSize();
        const textSize = 60;
        const textWidth = font.widthOfTextAtSize(watermarkText, textSize);
        
        page.drawText(watermarkText, {
            x: (width - textWidth) / 2,
            y: height / 2,
            size: textSize,
            font: font,
            color: rgb(0.75, 0.75, 0.75),
            opacity: 0.3,
            rotate: degrees(-45),
        });
    });
    
    return await pdfDoc.save();
}

/**
 * Adds page numbers to PDF
 */
export async function addPageNumbers(pdfUri: string): Promise<Uint8Array> {
    const response = await fetch(pdfUri);
    const pdfBytes = await response.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const pages = pdfDoc.getPages();
    
    pages.forEach((page, index) => {
        const { width, height } = page.getSize();
        const pageNumber = `${index + 1}`;
        const textSize = 12;
        const textWidth = font.widthOfTextAtSize(pageNumber, textSize);
        
        page.drawText(pageNumber, {
            x: (width - textWidth) / 2,
            y: 30,
            size: textSize,
            font: font,
            color: rgb(0.3, 0.3, 0.3),
        });
    });
    
    return await pdfDoc.save();
}

/**
 * Deletes specific pages from PDF
 */
export async function deletePages(pdfUri: string, pageIndicesToDelete: number[]): Promise<Uint8Array> {
    const response = await fetch(pdfUri);
    const pdfBytes = await response.arrayBuffer();
    const srcPdf = await PDFDocument.load(pdfBytes);
    
    const newPdf = await PDFDocument.create();
    const totalPages = srcPdf.getPageCount();
    
    // Keep pages that are NOT in the delete list
    const pagesToKeep = [];
    for (let i = 0; i < totalPages; i++) {
        if (!pageIndicesToDelete.includes(i)) {
            pagesToKeep.push(i);
        }
    }
    
    const copiedPages = await newPdf.copyPages(srcPdf, pagesToKeep);
    copiedPages.forEach(page => newPdf.addPage(page));
    
    return await newPdf.save();
}

/**
 * Compresses PDF (basic compression by re-saving)
 */
export async function compressPdf(pdfUri: string): Promise<Uint8Array> {
    const response = await fetch(pdfUri);
    const pdfBytes = await response.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    
    // pdf-lib doesn't have advanced compression, but re-saving can help
    // For real compression, you'd need image compression libraries
    return await pdfDoc.save({ useObjectStreams: false });
}
