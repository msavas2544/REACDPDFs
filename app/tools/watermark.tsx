import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { addWatermark } from '@/utils/pdfHelpers';
import { Stack } from 'expo-router';
import { Stamp, FileText } from 'lucide-react-native';

export default function WatermarkScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [watermarkText, setWatermarkText] = useState('');
    const [processing, setProcessing] = useState(false);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
            }
        } catch (e) {
            console.log('Picker error', e);
            alert('Dosya seçilirken hata oluştu');
        }
    };

    const downloadBlob = (blob: Blob, filename: string) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleWatermark = async () => {
        if (!file || !watermarkText.trim()) {
            alert('Lütfen PDF ve filigran metni girin');
            return;
        }

        setProcessing(true);
        
        try {
            const result = await addWatermark(file.uri, watermarkText);
            
            if (Platform.OS === 'web') {
                const blob = new Blob([result.buffer] as any, { type: 'application/pdf' });
                const filename = file.name.replace('.pdf', '_watermarked.pdf');
                downloadBlob(blob, filename);
            }
            
            alert('Filigran başarıyla eklendi!');
            setFile(null);
            setWatermarkText('');
        } catch (error) {
            console.error('Watermark error:', error);
            alert('Filigran eklenirken hata oluştu: ' + (error instanceof Error ? error.message : 'Bilinmeyen hata'));
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            <Stack.Screen options={{ title: 'Filigran Ekle' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <Stamp size={60} color="#607D8B" />
                    <Text style={styles.title}>Filigran Ekle</Text>
                    <Text style={styles.subtitle}>
                        PDF'inize özel filigran ekleyin.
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
                            <FileText size={30} color="#607D8B" />
                            <View style={styles.fileDetails}>
                                <Text style={styles.fileName}>{file.name}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setFile(null)}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Filigran Metni</Text>
                            <TextInput
                                style={styles.textInput}
                                value={watermarkText}
                                onChangeText={setWatermarkText}
                                placeholder="Örn: GİZLİ, TASLAK, vb."
                                placeholderTextColor="#999"
                            />
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, (processing || !watermarkText.trim()) && styles.disabledButton]}
                            onPress={handleWatermark}
                            disabled={processing || !watermarkText.trim()}
                        >
                            {processing ? (
                                <ActivityIndicator size="small" color="white" />
                            ) : (
                                <>
                                    <Stamp size={20} color="white" />
                                    <Text style={styles.actionButtonText}>Filigran Ekle</Text>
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
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
        maxWidth: 400,
    },
    uploadButton: {
        backgroundColor: '#607D8B',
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
        shadowRadius: 5,
        elevation: 3,
    },
    fileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        marginBottom: 20,
    },
    fileDetails: {
        flex: 1,
        marginLeft: 15,
    },
    fileName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    changeText: {
        color: '#607D8B',
        fontWeight: '600',
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    textInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#fff',
    },
    actionButton: {
        backgroundColor: '#607D8B',
        padding: 15,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 10,
    },
    disabledButton: {
        opacity: 0.6,
    },
    actionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});
