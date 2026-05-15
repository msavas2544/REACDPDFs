import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { splitPdf, getPdfPageCount } from '@/utils/pdfHelpers';
import { Stack } from 'expo-router';
import { FileOutput, FileText } from 'lucide-react-native';

export default function ExtractPagesScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [pageInput, setPageInput] = useState('');
    const [processing, setProcessing] = useState(false);
    const [pageCount, setPageCount] = useState(0);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
                const count = await getPdfPageCount(result.assets[0].uri);
                setPageCount(count);
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const parsePageNumbers = (input: string): number[] => {
        const pages: number[] = [];
        const parts = input.split(',');
        
        for (const part of parts) {
            const trimmed = part.trim();
            if (trimmed.includes('-')) {
                const [start, end] = trimmed.split('-').map(s => parseInt(s.trim()));
                for (let i = start; i <= end; i++) {
                    if (i > 0 && i <= pageCount) pages.push(i - 1);
                }
            } else {
                const num = parseInt(trimmed);
                if (num > 0 && num <= pageCount) pages.push(num - 1);
            }
        }
        return [...new Set(pages)];
    };

    const handleExtract = async () => {
        if (!file || !pageInput.trim()) return;
        setProcessing(true);
        
        try {
            const pageIndices = parsePageNumbers(pageInput);
            const extractedBytes = await splitPdf(file.uri, pageIndices);
            
            if (Platform.OS === 'web') {
                const blob = new Blob([extractedBytes.buffer] as any, { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `extracted_${file.name}`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }
            
            alert(`${pageIndices.length} sayfa çıkarıldı ve indirildi!`);
        } catch (error) {
            console.error('Extract error:', error);
            alert('Sayfa çıkarma hatası oluştu!');
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            <Stack.Screen options={{ title: 'Sayfaları Çıkar' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <FileOutput size={60} color="#2196F3" />
                    <Text style={styles.title}>PDF Sayfalarını Çıkar</Text>
                    <Text style={styles.subtitle}>
                        Belirli sayfaları yeni bir PDF dosyası olarak kaydedin.
                    </Text>
                </View>

                {!file ? (
                    <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
                        <FileText size={40} color="white" />
                        <Text style={styles.uploadButtonText}>PDF Seç</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.content}>
                        <View style={styles.fileInfo}>
                            <FileText size={30} color="#2196F3" />
                            <View style={styles.fileDetails}>
                                <Text style={styles.fileName}>{file.name}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setFile(null)}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.sectionLabel}>Çıkarılacak Sayfa Numaraları:</Text>
                        <Text style={styles.hint}>Örnek: 1-5, 8, 10-12</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="1-5, 8, 10-12"
                            value={pageInput}
                            onChangeText={setPageInput}
                        />

                        <TouchableOpacity
                            style={[styles.actionButton, (processing || !pageInput.trim()) && styles.disabledButton]}
                            onPress={handleExtract}
                            disabled={processing || !pageInput.trim()}
                        >
                            {processing ? (
                                <ActivityIndicator size="small" color="white" />
                            ) : (
                                <>
                                    <FileOutput size={20} color="white" />
                                    <Text style={styles.actionButtonText}>Sayfaları Çıkar</Text>
                                </>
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
        padding: 20,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginVertical: 30,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 15,
    },
    subtitle: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
    },
    uploadButton: {
        backgroundColor: '#2196F3',
        paddingVertical: 25,
        paddingHorizontal: 40,
        borderRadius: 10,
        alignItems: 'center',
        gap: 10,
    },
    uploadButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    content: {
        width: '100%',
        maxWidth: 600,
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    fileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        marginBottom: 20,
        gap: 10,
    },
    fileDetails: {
        flex: 1,
    },
    fileName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
    },
    changeText: {
        color: '#2196F3',
        fontSize: 14,
        fontWeight: '600',
    },
    sectionLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 5,
    },
    hint: {
        fontSize: 13,
        color: '#999',
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        fontSize: 15,
        marginBottom: 20,
    },
    actionButton: {
        backgroundColor: '#2196F3',
        paddingVertical: 15,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    disabledButton: {
        opacity: 0.6,
    },
    actionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
