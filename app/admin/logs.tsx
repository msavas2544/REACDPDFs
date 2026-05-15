import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react-native';

export default function LogsScreen() {
    const logs = [
        { id: 1, type: 'success', user: 'ahmet@example.com', action: 'PDF Birleştirme başarılı', time: '14:23:45', date: '13.01.2026' },
        { id: 2, type: 'error', user: 'ayse@example.com', action: 'Dosya yüklenemedi', time: '14:20:12', date: '13.01.2026' },
        { id: 3, type: 'success', user: 'mehmet@example.com', action: 'PDF Sıkıştırma tamamlandı', time: '14:15:33', date: '13.01.2026' },
        { id: 4, type: 'warning', user: 'fatma@example.com', action: 'Depolama limiti %80', time: '14:10:22', date: '13.01.2026' },
        { id: 5, type: 'success', user: 'ali@example.com', action: 'Sayfa çıkarma işlemi', time: '14:05:11', date: '13.01.2026' },
        { id: 6, type: 'success', user: 'zeynep@example.com', action: 'Filigran eklendi', time: '14:00:45', date: '13.01.2026' },
        { id: 7, type: 'error', user: 'can@example.com', action: 'OCR işlemi başarısız', time: '13:55:30', date: '13.01.2026' },
    ];

    const getLogIcon = (type: string) => {
        switch (type) {
            case 'success':
                return <CheckCircle size={20} color="#10b981" />;
            case 'error':
                return <XCircle size={20} color="#ef4444" />;
            case 'warning':
                return <AlertCircle size={20} color="#f59e0b" />;
            default:
                return <Clock size={20} color="#6b7280" />;
        }
    };

    const getLogColor = (type: string) => {
        switch (type) {
            case 'success':
                return '#d1fae5';
            case 'error':
                return '#fee2e2';
            case 'warning':
                return '#fef3c7';
            default:
                return '#f3f4f6';
        }
    };

    return (
        <>
            <Stack.Screen options={{ 
                title: 'Sistem Logları',
                headerStyle: { backgroundColor: '#1f2937' },
                headerTintColor: '#fff'
            }} />
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <Clock size={32} color="#10b981" />
                    <Text style={styles.headerTitle}>Sistem Logları</Text>
                    <Text style={styles.headerSubtitle}>Son aktiviteleri görüntüleyin</Text>
                </View>

                <View style={styles.logsList}>
                    {logs.map((log) => (
                        <View key={log.id} style={styles.logItem}>
                            <View style={[styles.logIndicator, { backgroundColor: getLogColor(log.type) }]}>
                                {getLogIcon(log.type)}
                            </View>
                            <View style={styles.logContent}>
                                <Text style={styles.logAction}>{log.action}</Text>
                                <Text style={styles.logUser}>Kullanıcı: {log.user}</Text>
                                <View style={styles.logTime}>
                                    <Text style={styles.logDate}>{log.date}</Text>
                                    <Text style={styles.logTimestamp}>{log.time}</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        padding: 24,
        backgroundColor: 'white',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1f2937',
        marginTop: 12,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6b7280',
    },
    logsList: {
        padding: 16,
        gap: 12,
    },
    logItem: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    logIndicator: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    logContent: {
        flex: 1,
    },
    logAction: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 4,
    },
    logUser: {
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 6,
    },
    logTime: {
        flexDirection: 'row',
        gap: 8,
    },
    logDate: {
        fontSize: 12,
        color: '#9ca3af',
    },
    logTimestamp: {
        fontSize: 12,
        color: '#9ca3af',
    },
});
