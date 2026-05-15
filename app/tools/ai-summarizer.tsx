import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { FileText, Sparkles } from 'lucide-react-native';

export default function AISummarizerScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [summary, setSummary] = useState('');
    const [loading, setLoading] = useState(false);
    const [summaryType, setSummaryType] = useState<'short' | 'medium' | 'detailed'>('medium');

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
                setSummary('');
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const handleSummarize = async () => {
        if (!file) return;
        setLoading(true);

        // Simulated AI summarization
        setTimeout(() => {
            const summaries = {
                short: 'Bu belge [konuyu] ele almaktadır. Temel çıkarımlar ve sonuçlar özetlenmiştir.',
                medium: 'Bu PDF belgesi [konuyu] detaylı bir şekilde incelemektedir. Belge başlıca şu konuları kapsamaktadır: [konu 1], [konu 2], ve [konu 3]. Önemli bulgular ve öneriler belgenin sonunda sunulmuştur.',
                detailed: 'Bu kapsamlı PDF belgesi [ana konuyu] derinlemesine analiz etmektedir.\n\nGiriş Bölümü: Belge, [konunun] önemini ve araştırma motivasyonunu açıklayarak başlamaktadır.\n\nMetodoloji: [Yöntemler ve yaklaşımlar açıklanır].\n\nBulgular: Araştırmanın temel bulguları şunlardır: [bulgular].\n\nSonuç: Belge, [sonuçlar ve öneriler] ile tamamlanmaktadır.'
            };
            setSummary(summaries[summaryType]);
            setLoading(false);
        }, 2000);
    };

    return (
        <>
            <Stack.Screen options={{ title: 'YZ PDF Özetleyici', headerStyle: { backgroundColor: '#9C27B0' }, headerTintColor: '#fff' }} />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Sparkles size={60} color="#9C27B0" />
                    <Text style={styles.title}>Yapay Zeka ile PDF Özetleme</Text>
                    <Text style={styles.subtitle}>
                        Uzun belgeleri hızlıca anlayın. AI teknolojisi ile otomatik özet oluşturun.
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
                            <TouchableOpacity onPress={() => { setFile(null); setSummary(''); }}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.sectionLabel}>Özet Tipi:</Text>
                        <View style={styles.typeButtons}>
                            <TouchableOpacity
                                style={[styles.typeButton, summaryType === 'short' && styles.typeButtonActive]}
                                onPress={() => setSummaryType('short')}
                            >
                                <Text style={[styles.typeButtonText, summaryType === 'short' && styles.typeButtonTextActive]}>Kısa</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.typeButton, summaryType === 'medium' && styles.typeButtonActive]}
                                onPress={() => setSummaryType('medium')}
                            >
                                <Text style={[styles.typeButtonText, summaryType === 'medium' && styles.typeButtonTextActive]}>Orta</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.typeButton, summaryType === 'detailed' && styles.typeButtonActive]}
                                onPress={() => setSummaryType('detailed')}
                            >
                                <Text style={[styles.typeButtonText, summaryType === 'detailed' && styles.typeButtonTextActive]}>Detaylı</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, loading && styles.disabledButton]}
                            onPress={handleSummarize}
                            disabled={loading}
                        >
                            {loading ? (
                                <ActivityIndicator size="small" color="white" />
                            ) : (
                                <>
                                    <Sparkles size={20} color="white" />
                                    <Text style={styles.actionButtonText}>Özetle</Text>
                                </>
                            )}
                        </TouchableOpacity>

                        {summary && (
                            <View style={styles.summaryContainer}>
                                <Text style={styles.summaryTitle}>📄 Özet:</Text>
                                <Text style={styles.summaryText}>{summary}</Text>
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
        marginBottom: 10,
    },
    typeButtons: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    typeButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#9C27B0',
        alignItems: 'center',
    },
    typeButtonActive: {
        backgroundColor: '#9C27B0',
    },
    typeButtonText: {
        color: '#9C27B0',
        fontSize: 14,
        fontWeight: '600',
    },
    typeButtonTextActive: {
        color: 'white',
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
    summaryContainer: {
        marginTop: 20,
        padding: 15,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#9C27B0',
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    summaryText: {
        fontSize: 15,
        color: '#555',
        lineHeight: 24,
    },
});
