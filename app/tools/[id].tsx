import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Construction, ArrowLeft } from 'lucide-react-native';

export default function GenericToolScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    
    // Convert kebab-case to Title Case for display
    const title = typeof id === 'string' 
        ? id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') 
        : 'Araç';

    return (
        <>
            <Stack.Screen options={{ title: title }} />
            <View style={styles.container}>
                <Construction size={80} color="#FF3D00" style={styles.icon} />
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.message}>
                    Bu özellik şu anda geliştirilme aşamasındadır.{"\n"}
                    Yakında çok daha gelişmiş özelliklerle burada olacak!
                </Text>

                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>Geliştirici Notu:</Text>
                    <Text style={styles.infoText}>
                        "Aşırı Gelişmiş" isteğinize uygun olarak, bu araç için özel bir arayüz ve 
                        gelişmiş işleme motoru hazırlanmaktadır. Şimdilik Merge, Split, JPG-to-PDF, OCR ve Compress 
                        araçlarını kullanabilirsiniz.
                    </Text>
                </View>

                <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                    <ArrowLeft color="white" size={20} />
                    <Text style={styles.buttonText}>Ana Sayfaya Dön</Text>
                </TouchableOpacity>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 30,
    },
    icon: {
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        textAlign: 'center',
    },
    message: {
        fontSize: 18,
        color: '#666',
        textAlign: 'center',
        lineHeight: 26,
        marginBottom: 40,
    },
    infoBox: {
        backgroundColor: '#FFF3E0',
        padding: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#FFD180',
        marginBottom: 40,
        maxWidth: 500,
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#E65100',
        marginBottom: 5,
    },
    infoText: {
        fontSize: 14,
        color: '#E65100',
        lineHeight: 20,
    },
    button: {
        backgroundColor: '#FF3D00',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    }
});
