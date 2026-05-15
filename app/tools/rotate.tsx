import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { rotatePdf } from '@/utils/pdfHelpers';
import { Stack } from 'expo-router';
import { RotateCw, FileText } from 'lucide-react-native';

export default function RotatePDFScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [rotation, setRotation] = useState<90 | 180 | 270>(90);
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
        }
    };

    const handleRotate = async () => {
        if (!file) return;
        setProcessing(true);
        
        try {
            const rotatedBytes = await rotatePdf(file.uri, rotation);
            
            if (Platform.OS === 'web') {
                const blob = new Blob([rotatedBytes.buffer] as any, { type: 'application/pdf' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `rotated_${file.name}`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }
            
            alert(`PDF ${rotation}° döndürüldü ve indirildi!`);
        } catch (error) {
            console.error('Rotation error:', error);
            alert('Döndürme hatası oluştu!');
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            <Stack.Screen options={{ title: 'PDF\'i Döndür' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <RotateCw size={60} color="#FF9800" />
                    <Text style={styles.title}>PDF Sayfalarını Döndür</Text>
                    <Text style={styles.subtitle}>
                        Yanlış yönlendirilmiş sayfaları düzeltin.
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
                            <FileText size={30} color="#FF9800" />
                            <View style={styles.fileDetails}>
                                <Text style={styles.fileName}>{file.name}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setFile(null)}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.sectionLabel}>Döndürme Açısı:</Text>
                        <View style={styles.rotationButtons}>
                            {[90, 180, 270].map((angle) => (
                                <TouchableOpacity
                                    key={angle}
                                    style={[styles.rotButton, rotation === angle && styles.rotButtonActive]}
                                    onPress={() => setRotation(angle as 90 | 180 | 270)}
                                >
                                    <RotateCw size={24} color={rotation === angle ? 'white' : '#FF9800'} />
                                    <Text style={[styles.rotButtonText, rotation === angle && styles.rotButtonTextActive]}>
                                        {angle}°
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, processing && styles.disabledButton]}
                            onPress={handleRotate}
                            disabled={processing}
                        >
                            {processing ? (
                                <ActivityIndicator size="small" color="white" />
                            ) : (
                                <>
                                    <RotateCw size={20} color="white" />
                                    <Text style={styles.actionButtonText}>Döndür</Text>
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
        backgroundColor: '#FF9800',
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
        color: '#FF9800',
        fontSize: 14,
        fontWeight: '600',
    },
    sectionLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 15,
    },
    rotationButtons: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 25,
    },
    rotButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#FF9800',
        gap: 8,
    },
    rotButtonActive: {
        backgroundColor: '#FF9800',
    },
    rotButtonText: {
        color: '#FF9800',
        fontSize: 16,
        fontWeight: '600',
    },
    rotButtonTextActive: {
        color: 'white',
    },
    actionButton: {
        backgroundColor: '#FF9800',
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
