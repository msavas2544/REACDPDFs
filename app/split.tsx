import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Platform, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { getPdfPageCount, splitPdf } from '@/utils/pdfHelpers';
import { Stack } from 'expo-router';
import { Scissors, FileText, CheckCircle } from 'lucide-react-native';

export default function SplitScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [pageCount, setPageCount] = useState<number>(0);
    const [rangeInput, setRangeInput] = useState('');
    const [processing, setProcessing] = useState(false);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                const picked = result.assets[0];
                setFile(picked);
                setProcessing(true);
                try {
                    const count = await getPdfPageCount(picked.uri);
                    setPageCount(count);
                    setRangeInput(`1-${count}`); // Default to all
                } catch (e) {
                    console.error("Failed to load PDF info", e);
                    alert("PDF bilgisi okunamadı.");
                } finally {
                    setProcessing(false);
                }
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const parseRange = (input: string, max: number): number[] => {
        const pages = new Set<number>();
        const parts = input.split(',');
        
        for (const part of parts) {
            const trimmed = part.trim();
            if (trimmed.includes('-')) {
                const [startStr, endStr] = trimmed.split('-');
                let start = parseInt(startStr);
                let end = parseInt(endStr);
                
                if (isNaN(start)) start = 1;
                if (isNaN(end)) end = max;
                
                // Clamp
                if (start < 1) start = 1;
                if (end > max) end = max;
                if (start > end) [start, end] = [end, start];

                for (let i = start; i <= end; i++) {
                    pages.add(i - 1); // 0-based
                }
            } else {
                let num = parseInt(trimmed);
                if (!isNaN(num) && num >= 1 && num <= max) {
                    pages.add(num - 1);
                }
            }
        }
        return Array.from(pages).sort((a, b) => a - b);
    };

    const handleSplit = async () => {
        if (!file || pageCount === 0) return;
        setProcessing(true);
        try {
            const indices = parseRange(rangeInput, pageCount);
            if (indices.length === 0) {
                alert("Lütfen geçerli bir sayfa aralığı girin.");
                return;
            }

            const pdfBytes = await splitPdf(file.uri, indices);
            
            if (Platform.OS === 'web') {
                const blob = new Blob([pdfBytes], { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `split_${file.name}`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } else {
                 alert("Bölme işlemi başarılı! (Dosya kaydetme)");
            }
        } catch (e) {
            console.error(e);
            alert("Bölme işlemi başarısız.");
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            <Stack.Screen options={{ title: 'PDF Ayır' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>PDF dosyasını ayır</Text>
                    <Text style={styles.subtitle}>
                        Sayfa aralıklarına göre PDF dosyalarını ayır.
                    </Text>
                </View>

                {!file ? (
                    <TouchableOpacity style={styles.largeButton} onPress={pickDocument}>
                        <Scissors size={40} color="white" />
                        <Text style={styles.largeButtonText}>PDF Seç</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.content}>
                        <View style={styles.fileInfo}>
                            <FileText size={40} color="#E53935" />
                            <View>
                                <Text style={styles.fileName}>{file.name}</Text>
                                <Text style={styles.fileMeta}>{pageCount} sayfa</Text>
                            </View>
                            <TouchableOpacity onPress={() => setFile(null)}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.options}>
                            <Text style={styles.label}>Sayfa Aralıkları:</Text>
                            <TextInput 
                                style={styles.input} 
                                value={rangeInput}
                                onChangeText={setRangeInput}
                                placeholder="Örn: 1-5, 8, 10-12"
                                placeholderTextColor="#999"
                            />
                            <Text style={styles.hint}>
                                Format: 1-5, 8, 11-13 (Virgülle ayırın)
                            </Text>
                        </View>

                        <TouchableOpacity 
                            style={[styles.actionButton, processing && styles.disabledButton]}
                            onPress={handleSplit}
                            disabled={processing}
                        >
                            {processing ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text style={styles.actionButtonText}>PDF BÖL</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        padding: 20,
    },
    header: {
        marginBottom: 30,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
    largeButton: {
        backgroundColor: '#E53935',
        paddingHorizontal: 40,
        paddingVertical: 20,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        marginTop: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 6,
    },
    largeButtonText: {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        width: '100%',
        maxWidth: 500,
        marginTop: 20,
    },
    fileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        gap: 15,
        marginBottom: 30,
    },
    fileName: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#333',
        maxWidth: 200,
    },
    fileMeta: {
        color: '#666',
    },
    changeText: {
        color: '#E53935',
        fontWeight: 'bold',
        marginLeft: 'auto',
    },
    options: {
        marginBottom: 30,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 15,
        borderRadius: 8,
        fontSize: 18,
        color: '#333',
        backgroundColor: '#fff',
    },
    hint: {
        marginTop: 5,
        color: '#888',
        fontSize: 12,
    },
    actionButton: {
        backgroundColor: '#E53935',
        padding: 20,
        borderRadius: 8,
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#e57373',
        opacity: 0.8,
    },
    actionButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    }
});
