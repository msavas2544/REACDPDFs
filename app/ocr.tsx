import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, ActivityIndicator, Image, TextInput } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { Scan, FileText, Check, Copy } from 'lucide-react-native';

// Mock language list
const LANGUAGES = [
    { code: 'tur', name: 'Türkçe' },
    { code: 'eng', name: 'English' },
    { code: 'deu', name: 'Deutsch' },
    { code: 'fra', name: 'Français' },
];

export default function OCRScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [language, setLanguage] = useState('tur');
    const [processing, setProcessing] = useState(false);
    const [resultText, setResultText] = useState('');
    const [progress, setProgress] = useState(0);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: ['application/pdf', 'image/*'],
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
                setResultText('');
                setProgress(0);
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const handleOCR = async () => {
        if (!file) return;
        setProcessing(true);
        setResultText('');
        
        // Simulation of OCR process
        // In a real app, you would use Tesseract.js (Web) or MLKit (Native)
        let progressVal = 0;
        const interval = setInterval(() => {
            progressVal += 10;
            setProgress(progressVal);
            if (progressVal >= 100) {
                clearInterval(interval);
                setProcessing(false);
                setResultText(`[OCR ÇIKTISI - SİMÜLASYON]\n\nDosya: ${file.name}\nDil: ${LANGUAGES.find(l => l.code === language)?.name}\n\nBu bir örnek metindir. Gerçek OCR işlemi için Tesseract.js veya Google ML Kit entegrasyonu gereklidir. \n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`);
            }
        }, 300);
    };

    const copyToClipboard = () => {
        // clipboard logic
        // Clipboard.setString(resultText); 
        alert("Metin kopyalandı!");
    };

    return (
        <>
            <Stack.Screen options={{ title: 'OCR PDF' }} />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>PDF OCR Tarama</Text>
                    <Text style={styles.subtitle}>
                        Taranan PDF dosyalarındaki metinleri tanıyın ve dönüştürün.
                    </Text>
                </View>

                {!file ? (
                    <TouchableOpacity style={styles.largeButton} onPress={pickDocument}>
                        <Scan size={40} color="white" />
                        <Text style={styles.largeButtonText}>Dosya Seçin (PDF/JPG)</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.content}>
                        <View style={styles.fileInfo}>
                            <FileText size={30} color="#E53935" />
                            <Text style={styles.fileName}>{file.name}</Text>
                            <TouchableOpacity onPress={() => setFile(null)}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.options}>
                            <Text style={styles.sectionTitle}>Dil Seçimi</Text>
                            <View style={styles.langGrid}>
                                {LANGUAGES.map(l => (
                                    <TouchableOpacity 
                                        key={l.code} 
                                        style={[styles.langButton, language === l.code && styles.langButtonActive]}
                                        onPress={() => setLanguage(l.code)}
                                    >
                                        <Text style={[styles.langText, language === l.code && styles.langTextActive]}>{l.name}</Text>
                                        {language === l.code && <Check size={16} color="white" />}
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {!resultText && (
                            <TouchableOpacity 
                                style={[styles.actionButton, processing && styles.disabledButton]}
                                onPress={handleOCR}
                                disabled={processing}
                            >
                                {processing ? (
                                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                                        <ActivityIndicator color="white" />
                                        <Text style={styles.actionButtonText}>TARANIYOR... %{progress}</Text>
                                    </View>
                                ) : (
                                    <Text style={styles.actionButtonText}>METNİ TARA (OCR)</Text>
                                )}
                            </TouchableOpacity>
                        )}

                        {resultText ? (
                            <View style={styles.resultContainer}>
                                <View style={styles.resultHeader}>
                                    <Text style={styles.sectionTitle}>Sonuç</Text>
                                    <TouchableOpacity style={styles.copyButton} onPress={copyToClipboard}>
                                        <Copy size={16} color="#333" />
                                        <Text style={styles.copyText}>Kopyala</Text>
                                    </TouchableOpacity>
                                </View>
                                <TextInput 
                                    style={styles.resultInput}
                                    multiline
                                    value={resultText}
                                    editable={false}
                                />
                                <TouchableOpacity 
                                    style={styles.secondaryButton} 
                                    onPress={() => {setResultText(''); setProgress(0);}}
                                >
                                    <Text style={styles.secondaryButtonText}>Yeni Tarama</Text>
                                </TouchableOpacity>
                            </View>
                        ) : null}
                    </View>
                )}
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        padding: 20,
    },
    header: {
        marginBottom: 30,
        alignItems: 'center',
        marginTop: 20,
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
        textAlign: 'center',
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
        maxWidth: 600,
        marginTop: 20,
    },
    fileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        gap: 15,
        marginBottom: 20,
    },
    fileName: {
        flex: 1,
        fontWeight: 'bold',
        fontSize: 16,
        color: '#333',
    },
    changeText: {
        color: '#E53935',
        fontWeight: 'bold',
    },
    options: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    langGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    langButton: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: 'white',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    langButtonActive: {
        backgroundColor: '#E53935',
        borderColor: '#E53935',
    },
    langText: {
        color: '#333',
    },
    langTextActive: {
        color: 'white',
        fontWeight: 'bold',
    },
    actionButton: {
        backgroundColor: '#E53935',
        padding: 20,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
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
    resultContainer: {
        marginTop: 30,
    },
    resultHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    copyButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        padding: 5,
    },
    copyText: {
        color: '#333',
    },
    resultInput: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 15,
        minHeight: 200,
        textAlignVertical: 'top',
        fontSize: 16,
        marginBottom: 20,
        backgroundColor: '#fafafa',
    },
    secondaryButton: {
        padding: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
    },
    secondaryButtonText: {
        color: '#666',
        fontWeight: 'bold',
        fontSize: 16,
    }
});
