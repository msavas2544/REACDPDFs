import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { HelpCircle, FileText, CheckCircle } from 'lucide-react-native';

type Question = {
    question: string;
    options: string[];
    correctAnswer: number;
};

export default function AIQuizCreatorScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [generating, setGenerating] = useState(false);
    const [questionCount, setQuestionCount] = useState<5 | 10 | 15>(10);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
                setQuestions([]);
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const handleGenerate = async () => {
        if (!file) return;
        setGenerating(true);

        // Simulated question generation
        setTimeout(() => {
            const sampleQuestions: Question[] = Array.from({ length: questionCount }, (_, i) => ({
                question: `Belgeye göre ${i + 1}. soru örneği nedir?`,
                options: [
                    'Seçenek A: İlk cevap',
                    'Seçenek B: İkinci cevap',
                    'Seçenek C: Üçüncü cevap',
                    'Seçenek D: Dördüncü cevap'
                ],
                correctAnswer: Math.floor(Math.random() * 4)
            }));
            setQuestions(sampleQuestions);
            setGenerating(false);
        }, 2000);
    };

    return (
        <>
            <Stack.Screen options={{ title: 'AI Soru Oluşturucu', headerStyle: { backgroundColor: '#9C27B0' }, headerTintColor: '#fff' }} />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <HelpCircle size={60} color="#9C27B0" />
                    <Text style={styles.title}>Soru ve Test Oluştur</Text>
                    <Text style={styles.subtitle}>
                        PDF içeriğinden otomatik olarak çoktan seçmeli sorular oluşturun.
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
                            <TouchableOpacity onPress={() => { setFile(null); setQuestions([]); }}>
                                <Text style={styles.changeText}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.sectionLabel}>Soru Sayısı:</Text>
                        <View style={styles.countButtons}>
                            {[5, 10, 15].map((count) => (
                                <TouchableOpacity
                                    key={count}
                                    style={[styles.countButton, questionCount === count && styles.countButtonActive]}
                                    onPress={() => setQuestionCount(count as 5 | 10 | 15)}
                                >
                                    <Text style={[styles.countButtonText, questionCount === count && styles.countButtonTextActive]}>
                                        {count} Soru
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity
                            style={[styles.actionButton, generating && styles.disabledButton]}
                            onPress={handleGenerate}
                            disabled={generating}
                        >
                            {generating ? (
                                <>
                                    <ActivityIndicator size="small" color="white" />
                                    <Text style={styles.actionButtonText}>Sorular Oluşturuluyor...</Text>
                                </>
                            ) : (
                                <>
                                    <HelpCircle size={20} color="white" />
                                    <Text style={styles.actionButtonText}>Soru Oluştur</Text>
                                </>
                            )}
                        </TouchableOpacity>

                        {questions.length > 0 && (
                            <View style={styles.questionsContainer}>
                                <Text style={styles.questionsTitle}>📝 Oluşturulan Sorular ({questions.length}):</Text>
                                {questions.map((q, idx) => (
                                    <View key={idx} style={styles.questionCard}>
                                        <Text style={styles.questionNumber}>Soru {idx + 1}</Text>
                                        <Text style={styles.questionText}>{q.question}</Text>
                                        <View style={styles.options}>
                                            {q.options.map((opt, optIdx) => (
                                                <View key={optIdx} style={styles.optionRow}>
                                                    {optIdx === q.correctAnswer && (
                                                        <CheckCircle size={16} color="#4caf50" />
                                                    )}
                                                    <Text style={[styles.optionText, optIdx === q.correctAnswer && styles.correctOption]}>
                                                        {opt}
                                                    </Text>
                                                </View>
                                            ))}
                                        </View>
                                    </View>
                                ))}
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
    countButtons: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    countButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#9C27B0',
        alignItems: 'center',
    },
    countButtonActive: {
        backgroundColor: '#9C27B0',
    },
    countButtonText: {
        color: '#9C27B0',
        fontSize: 14,
        fontWeight: '600',
    },
    countButtonTextActive: {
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
    questionsContainer: {
        marginTop: 20,
    },
    questionsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    questionCard: {
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        borderLeftWidth: 4,
        borderLeftColor: '#9C27B0',
    },
    questionNumber: {
        fontSize: 12,
        color: '#9C27B0',
        fontWeight: '600',
        marginBottom: 5,
    },
    questionText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
        marginBottom: 12,
    },
    options: {
        gap: 8,
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    optionText: {
        fontSize: 14,
        color: '#555',
    },
    correctOption: {
        color: '#4caf50',
        fontWeight: '600',
    },
});
