import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { PenTool, FileText } from 'lucide-react-native';

export default function EditPDFScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);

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

    return (
        <>
            <Stack.Screen options={{ title: 'PDF Düzenleme' }} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <PenTool size={60} color="#4CAF50" />
                    <Text style={styles.title}>PDF Düzenleme</Text>
                    <Text style={styles.subtitle}>
                        Metin ekle, şekil çiz ve PDF'inizi özelleştirin.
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
                            <FileText size={30} color="#4CAF50" />
                            <Text style={styles.fileName}>{file.name}</Text>
                        </View>
                        <Text style={styles.demoText}>
                            📝 Gerçek uygulamada burada PDF düzenleme editörü olacak.
                        </Text>
                    </View>
                )}
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5', alignItems: 'center' },
    header: { alignItems: 'center', marginVertical: 30 },
    title: { fontSize: 26, fontWeight: 'bold', color: '#333', marginTop: 15 },
    subtitle: { fontSize: 15, color: '#666', textAlign: 'center', marginTop: 10 },
    uploadButton: { backgroundColor: '#4CAF50', paddingVertical: 25, paddingHorizontal: 40, borderRadius: 10, alignItems: 'center', gap: 10 },
    uploadButtonText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
    content: { width: '100%', maxWidth: 600, backgroundColor: 'white', padding: 20, borderRadius: 10 },
    fileInfo: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#f9f9f9', borderRadius: 8, gap: 10 },
    fileName: { flex: 1, fontSize: 15, fontWeight: '600', color: '#333' },
    demoText: { marginTop: 20, padding: 15, backgroundColor: '#e3f2fd', borderRadius: 8, fontSize: 14, color: '#555' },
});
