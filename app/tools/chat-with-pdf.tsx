import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Stack } from 'expo-router';
import { MessageSquare, FileText, Send } from 'lucide-react-native';

export default function ChatWithPDFScreen() {
    const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
    const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai', text: string }>>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const pickDocument = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                multiple: false,
                copyToCacheDirectory: true
            });

            if (!result.canceled && result.assets && result.assets[0]) {
                setFile(result.assets[0]);
                setMessages([{ 
                    role: 'ai', 
                    text: `PDF yüklendi: ${result.assets[0].name}. Belge hakkında bana sorular sorabilirsiniz!` 
                }]);
            }
        } catch (e) {
            console.log('Picker error', e);
        }
    };

    const handleSend = async () => {
        if (!input.trim() || !file) return;
        
        const userMessage = input.trim();
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setInput('');
        setLoading(true);

        // Simulated AI response
        setTimeout(() => {
            setMessages(prev => [...prev, { 
                role: 'ai', 
                text: `Bu bir demo yanıtıdır. Gerçek AI entegrasyonu için OpenAI API veya benzeri bir servis kullanılmalıdır. Sorduğunuz: "${userMessage}"` 
            }]);
            setLoading(false);
        }, 1500);
    };

    return (
        <>
            <Stack.Screen options={{ title: 'PDF ile Sohbet', headerStyle: { backgroundColor: '#9C27B0' }, headerTintColor: '#fff' }} />
            <View style={styles.container}>
                {!file ? (
                    <View style={styles.emptyState}>
                        <MessageSquare size={80} color="#9C27B0" />
                        <Text style={styles.emptyTitle}>PDF ile Sohbet Et</Text>
                        <Text style={styles.emptySubtitle}>
                            Yapay zeka asistanı PDF içeriğini analiz eder ve sorularınızı yanıtlar.
                        </Text>
                        <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
                            <FileText size={24} color="white" />
                            <Text style={styles.uploadButtonText}>PDF Yükle</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.chatContainer}>
                        <View style={styles.fileHeader}>
                            <FileText size={20} color="#9C27B0" />
                            <Text style={styles.fileName}>{file.name}</Text>
                            <TouchableOpacity onPress={() => { setFile(null); setMessages([]); }}>
                                <Text style={styles.changeBtn}>Değiştir</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
                            {messages.map((msg, idx) => (
                                <View key={idx} style={[styles.messageBubble, msg.role === 'user' ? styles.userBubble : styles.aiBubble]}>
                                    <Text style={[styles.messageText, msg.role === 'user' ? styles.userText : styles.aiText]}>
                                        {msg.text}
                                    </Text>
                                </View>
                            ))}
                            {loading && (
                                <View style={styles.loadingBubble}>
                                    <ActivityIndicator size="small" color="#9C27B0" />
                                </View>
                            )}
                        </ScrollView>

                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="PDF hakkında bir soru sorun..."
                                value={input}
                                onChangeText={setInput}
                                onSubmitEditing={handleSend}
                            />
                            <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                                <Send size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
    },
    emptyTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
    },
    emptySubtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
        maxWidth: 400,
    },
    uploadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#9C27B0',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 8,
        marginTop: 30,
        gap: 10,
    },
    uploadButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    chatContainer: {
        flex: 1,
    },
    fileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        gap: 10,
    },
    fileName: {
        flex: 1,
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    changeBtn: {
        color: '#9C27B0',
        fontSize: 14,
        fontWeight: '600',
    },
    messagesContainer: {
        flex: 1,
    },
    messagesContent: {
        padding: 15,
    },
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 12,
        marginBottom: 10,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: '#9C27B0',
    },
    aiBubble: {
        alignSelf: 'flex-start',
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    messageText: {
        fontSize: 15,
    },
    userText: {
        color: 'white',
    },
    aiText: {
        color: '#333',
    },
    loadingBubble: {
        alignSelf: 'flex-start',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#ddd',
        gap: 10,
    },
    input: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 25,
        fontSize: 15,
    },
    sendButton: {
        backgroundColor: '#9C27B0',
        width: 45,
        height: 45,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
