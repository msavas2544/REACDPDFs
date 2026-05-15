import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { Monitor, FileText } from 'lucide-react-native';

export default function PPTToPDFScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [processing, setProcessing] = useState(false);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: ['application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.ms-powerpoint'],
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

    const handleConvert = async () => {
        if (!file) return;
        setProcessing(true);
        
        setTimeout(() => {
            setProcessing(false);
            alert(`PowerPoint PDF'e dönüştürüldü!\n(Not: Bu bir demo simülasyonudur.)`);
        }, 1500);
    };

    return (
        <>
            <Stack.Screen options={{ title: 'PPT\'den PDF\'e' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <Monitor size={60} color="#FF5722" />
                    <Text style={styles.title}>PPT'den PDF'e</Text>
                    <Text style={styles.subtitle}>
                        PowerPoint sunumlarınızı PDF formatına dönüştürün.
                    </Text>
                </View>

                {!file ? (
                    <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
                        <FileText size={40} color="white" />
                        <Text style={styles.uploadButtonText}>PPT Dosyası Seç</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.content}>
                        <View style={styles.fileInfo}>
                            <FileText size={30} color="#FF5722" />
                            <View style={styles.fileDetails}>
                                <Text style={styles.fileName}>{file.name}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setFile(null)}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, processing && styles.disabledButton]}
                            onPress={handleConvert}
                            disabled={processing}
                        >
                            {processing ? (
                                <ActivityIndicator size="small" color="white" />
                            ) : (
                                <>
                                    <Monitor size={20} color="white" />
                                    <Text style={styles.actionButtonText}>PDF'e Dönüştür</Text>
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
        backgroundColor: '#FF5722',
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
        color: '#FF5722',
        fontWeight: '600',
    },
    actionButton: {
        backgroundColor: '#FF5722',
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
