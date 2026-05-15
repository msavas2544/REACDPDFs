import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { Languages, FileText, Download } from 'lucide-react-native';

const LANGUAGES = [
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
];

export default function PDFTranslatorScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [targetLang, setTargetLang] = useState('en');
    const [translating, setTranslating] = useState(false);
    const [translated, setTranslated] = useState(false);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
                setTranslated(false);
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const handleTranslate = async () => {
        if (!file) return;
        setTranslating(true);

        // Simulated translation
        setTimeout(() => {
            setTranslating(false);
            setTranslated(true);
            alert(`PDF ${LANGUAGES.find(l => l.code === targetLang)?.name} diline çevrildi!\n(Not: Bu bir demo simülasyonudur. Gerçek çeviri için Google Cloud Translation API veya benzeri kullanılmalıdır.)`);
        }, 2500);
    };

    return (
        <>
            <Stack.Screen options={{ title: 'PDF Çevirmeni', headerStyle: { backgroundColor: '#9C27B0' }, headerTintColor: '#fff' }} />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Languages size={60} color="#9C27B0" />
                    <Text style={styles.title}>PDF Çeviri</Text>
                    <Text style={styles.subtitle}>
                        Belgelerinizi anında başka dillere çevirin. Düzen ve formatı koruyarak profesyonel çeviri.
                    </Text>
                </View>

                {!file ? (
                    <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
                        <FileText size={40} color="white" />
                        <Text style={styles.uploadButtonText}>PDF Yükle</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.content}>
                        <View style={styles.fileInfo}>
                            <FileText size={30} color="#9C27B0" />
                            <View style={styles.fileDetails}>
                                <Text style={styles.fileName}>{file.name}</Text>
                                <Text style={styles.fileMeta}>{(file.size ? (file.size / 1024 / 1024).toFixed(2) : '?')} MB</Text>
                            </View>
                            <TouchableOpacity onPress={() => { setFile(null); setTranslated(false); }}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.sectionLabel}>Hedef Dil Seçin:</Text>
                        <View style={styles.languageGrid}>
                            {LANGUAGES.map((lang) => (
                                <TouchableOpacity
                                    key={lang.code}
                                    style={[styles.langButton, targetLang === lang.code && styles.langButtonActive]}
                                    onPress={() => setTargetLang(lang.code)}
                                >
                                    <Text style={styles.langFlag}>{lang.flag}</Text>
                                    <Text style={[styles.langText, targetLang === lang.code && styles.langTextActive]}>
                                        {lang.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, translating && styles.disabledButton]}
                            onPress={handleTranslate}
                            disabled={translating}
                        >
                            {translating ? (
                                <>
                                    <ActivityIndicator size="small" color="white" />
                                    <Text style={styles.actionButtonText}>Çevriliyor...</Text>
                                </>
                            ) : (
                                <>
                                    <Languages size={20} color="white" />
                                    <Text style={styles.actionButtonText}>Çevir</Text>
                                </>
                            )}
                        </TouchableOpacity>

                        {translated && (
                            <View style={styles.successBox}>
                                <Text style={styles.successText}>✅ Çeviri tamamlandı!</Text>
                                <TouchableOpacity style={styles.downloadButton}>
                                    <Download size={18} color="#9C27B0" />
                                    <Text style={styles.downloadText}>Çevrilmiş PDF'i İndir</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                )}
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f5f5f5',
        minHeight: '100%',
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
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
        maxWidth: 500,
    },
    uploadButton: {
        backgroundColor: '#9C27B0',
        paddingVertical: 25,
        paddingHorizontal: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        gap: 10,
        minWidth: 250,
    },
    uploadButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    content: {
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
    fileMeta: {
        fontSize: 13,
        color: '#999',
        marginTop: 3,
    },
    changeText: {
        color: '#9C27B0',
        fontSize: 14,
        fontWeight: '600',
    },
    sectionLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 15,
    },
    languageGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 20,
    },
    langButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#ddd',
        backgroundColor: '#fafafa',
        gap: 8,
        minWidth: 120,
    },
    langButtonActive: {
        borderColor: '#9C27B0',
        backgroundColor: '#f3e5f5',
    },
    langFlag: {
        fontSize: 20,
    },
    langText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    langTextActive: {
        color: '#9C27B0',
        fontWeight: '600',
    },
    actionButton: {
        backgroundColor: '#9C27B0',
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
    successBox: {
        marginTop: 20,
        padding: 15,
        backgroundColor: '#e8f5e9',
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#4caf50',
    },
    successText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2e7d32',
        marginBottom: 10,
    },
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        backgroundColor: 'white',
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#9C27B0',
        gap: 8,
    },
    downloadText: {
        color: '#9C27B0',
        fontSize: 14,
        fontWeight: '600',
    },
});
