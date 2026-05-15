import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Settings, Bell, Shield, Database, Globe } from 'lucide-react-native';

export default function SettingsScreen() {
    const [notifications, setNotifications] = useState(true);
    const [autoBackup, setAutoBackup] = useState(false);
    const [maintenanceMode, setMaintenanceMode] = useState(false);

    return (
        <>
            <Stack.Screen options={{ 
                title: 'Ayarlar',
                headerStyle: { backgroundColor: '#1f2937' },
                headerTintColor: '#fff'
            }} />
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <Settings size={32} color="#f59e0b" />
                    <Text style={styles.headerTitle}>Sistem Ayarları</Text>
                    <Text style={styles.headerSubtitle}>Uygulama yapılandırması</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Genel Ayarlar</Text>
                    
                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Bell size={20} color="#3b82f6" />
                            <View style={styles.settingText}>
                                <Text style={styles.settingLabel}>Bildirimler</Text>
                                <Text style={styles.settingDescription}>E-posta bildirimleri gönder</Text>
                            </View>
                        </View>
                        <Switch value={notifications} onValueChange={setNotifications} />
                    </View>

                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Database size={20} color="#10b981" />
                            <View style={styles.settingText}>
                                <Text style={styles.settingLabel}>Otomatik Yedekleme</Text>
                                <Text style={styles.settingDescription}>Günlük veritabanı yedeği</Text>
                            </View>
                        </View>
                        <Switch value={autoBackup} onValueChange={setAutoBackup} />
                    </View>

                    <View style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                            <Shield size={20} color="#ef4444" />
                            <View style={styles.settingText}>
                                <Text style={styles.settingLabel}>Bakım Modu</Text>
                                <Text style={styles.settingDescription}>Siteyi geçici kapat</Text>
                            </View>
                        </View>
                        <Switch value={maintenanceMode} onValueChange={setMaintenanceMode} />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Sunucu Bilgileri</Text>
                    
                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>Sunucu Durumu</Text>
                        <Text style={styles.infoValue}>🟢 Çalışıyor</Text>
                    </View>

                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>Toplam Depolama</Text>
                        <Text style={styles.infoValue}>500 GB</Text>
                    </View>

                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>Kullanılan Depolama</Text>
                        <Text style={styles.infoValue}>127 GB (25%)</Text>
                    </View>

                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>API İstekleri (Bugün)</Text>
                        <Text style={styles.infoValue}>8,452</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <TouchableOpacity style={styles.dangerButton}>
                        <Text style={styles.dangerButtonText}>Tüm Logları Temizle</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.dangerButton}>
                        <Text style={styles.dangerButtonText}>Veritabanını Sıfırla</Text>
                    </TouchableOpacity>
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
    section: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 16,
    },
    settingItem: {
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    settingInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 12,
    },
    settingText: {
        flex: 1,
    },
    settingLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 2,
    },
    settingDescription: {
        fontSize: 13,
        color: '#6b7280',
    },
    infoCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    infoLabel: {
        fontSize: 14,
        color: '#6b7280',
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1f2937',
    },
    dangerButton: {
        backgroundColor: '#fee2e2',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#fecaca',
    },
    dangerButtonText: {
        color: '#ef4444',
        fontSize: 15,
        fontWeight: '600',
        textAlign: 'center',
    },
});
