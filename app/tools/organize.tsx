import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { LayoutGrid, FileText } from 'lucide-react-native';

export default function OrganizePagesScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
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

    const handleOrganize = async () => {
        if (!file) return;
        setProcessing(true);
        
        setTimeout(() => {
            setProcessing(false);
            alert('Sayfalar yeniden düzenlendi!\n(Not: Bu bir demo simülasyonudur. Gerçek uygulamada sürükle-bırak arayüzü olmalıdır.)');
        }, 1500);
    };

    return (
        <>
            <Stack.Screen options={{ title: 'PDF Düzenle' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <LayoutGrid size={60} color="#00BCD4" />
                    <Text style={styles.title}>Sayfa Sıralamasını Düzenle</Text>
                    <Text style={styles.subtitle}>
                        PDF sayfalarını yeniden sıralayın ve organize edin.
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
                            <FileText size={30} color="#00BCD4" />
                            <View style={styles.fileDetails}>
                                <Text style={styles.fileName}>{file.name}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setFile(null)}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.infoBox}>
                            <Text style={styles.infoText}>
                                💡 Gerçek uygulamada burada sayfa önizlemeleri görünecek ve sürükle-bırak ile yeniden sıralanabilecek.
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, processing && styles.disabledButton]}
                            onPress={handleOrganize}
                            disabled={processing}
                        >
                            {processing ? (
                                <ActivityIndicator size="small" color="white" />
                            ) : (
                                <>
                                    <LayoutGrid size={20} color="white" />
                                    <Text style={styles.actionButtonText}>Kaydet</Text>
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
        backgroundColor: '#00BCD4',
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
        color: '#00BCD4',
        fontSize: 14,
        fontWeight: '600',
    },
    infoBox: {
        backgroundColor: '#e3f2fd',
        padding: 15,
        borderRadius: 8,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#00BCD4',
    },
    infoText: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
    },
    actionButton: {
        backgroundColor: '#00BCD4',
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
