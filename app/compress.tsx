import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';
import { compressPdf } from '@/utils/pdfHelpers';
import { Stack } from 'expo-router';
import { Minimize2, FileText, Download, Check } from 'lucide-react-native';

export default function CompressScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [processing, setProcessing] = useState(false);
    const [compressed, setCompressed] = useState(false);
    const [originalSize, setOriginalSize] = useState(0);
    const [compressedSize, setCompressedSize] = useState(0);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
                setOriginalSize(result.assets[0].size || 0);
                setCompressed(false);
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const handleCompress = async () => {
        if (!file) return;
        setProcessing(true);
        
        try {
            const compressedBytes = await compressPdf(file.uri);
            setCompressedSize(compressedBytes.length);
            
            if (Platform.OS === 'web') {
                const blob = new Blob([compressedBytes.buffer] as any, { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `compressed_${file.name}`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }
            
            setCompressed(true);
        } catch (error) {
            console.error('Compression error:', error);
            alert('Sıkıştırma hatası oluştu!');
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            <Stack.Screen options={{ title: 'PDF Küçültme' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <Minimize2 size={60} color="#E53935" />
                    <Text style={styles.title}>PDF Sıkıştır</Text>
                    <Text style={styles.subtitle}>
                        Dosya boyutunu azaltın, kaliteyi koruyun.
                    </Text>
                </View>

                {!file ? (
                    <TouchableOpacity style={styles.largeButton} onPress={pickDocument}>
                        <FileText size={40} color="white" />
                        <Text style={styles.largeButtonText}>PDF Seç</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.content}>
                        <View style={styles.fileInfo}>
                            <FileText size={40} color="#E53935" />
                            <View style={{ flex: 1 }}>
                                <Text style={styles.fileName}>{file.name}</Text>
                                <Text style={styles.fileMeta}>
                                    {(originalSize / 1024 / 1024).toFixed(2)} MB
                                </Text>
                            </View>
                            <TouchableOpacity onPress={() => { setFile(null); setCompressed(false); }}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        {compressed && (
                            <View style={styles.resultBox}>
                                <Text style={styles.resultTitle}>✅ Sıkıştırma Tamamlandı!</Text>
                                <Text style={styles.resultText}>
                                    Orijinal: {(originalSize / 1024 / 1024).toFixed(2)} MB
                                </Text>
                                <Text style={styles.resultText}>
                                    Sıkıştırılmış: {(compressedSize / 1024 / 1024).toFixed(2)} MB
                                </Text>
                                <Text style={styles.resultSavings}>
                                    %{(((originalSize - compressedSize) / originalSize) * 100).toFixed(0)} tasarruf
                                </Text>
                            </View>
                        )}

                        <TouchableOpacity 
                            style={[styles.actionButton, processing && styles.disabledButton]}
                            onPress={handleCompress}
                            disabled={processing}
                        >
                            {processing ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <>
                                    <Minimize2 size={20} color="white" />
                                    <Text style={styles.actionButtonText}>PDF KÜÇÜLT</Text>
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
    sectionLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    levels: {
        gap: 10,
        marginBottom: 30,
    },
    levelCard: {
        padding: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    levelCardActive: {
        borderColor: '#E53935',
        backgroundColor: '#fff5f5',
        borderWidth: 2,
    },
    levelTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    levelDesc: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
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
    },
    resultBox: {
        backgroundColor: '#e8f5e9',
        padding: 15,
        borderRadius: 8,
        marginBottom: 20,
    },
    resultTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2e7d32',
        marginBottom: 10,
    },
    resultText: {
        fontSize: 14,
        color: '#555',
        marginBottom: 5,
    },
    resultSavings: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4caf50',
        marginTop: 5,
    },
});
