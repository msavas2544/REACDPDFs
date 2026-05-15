import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Stack, Link } from 'expo-router';
import { 
    Users, 
    FileText, 
    Activity, 
    Settings, 
    TrendingUp,
    Clock,
    HardDrive,
    Shield,
} from 'lucide-react-native';

export default function AdminDashboard() {
    const stats = [
        { title: 'Toplam Kullanıcı', value: '2,547', icon: Users, color: '#3b82f6', change: '+12%' },
        { title: 'PDF İşlemleri', value: '45,231', icon: FileText, color: '#10b981', change: '+23%' },
        { title: 'Aktif Oturum', value: '328', icon: Activity, color: '#f59e0b', change: '+8%' },
        { title: 'Depolama', value: '127 GB', icon: HardDrive, color: '#8b5cf6', change: '+15%' },
    ];

    const recentActivities = [
        { user: 'user@example.com', action: 'PDF Birleştirme', time: '2 dakika önce' },
        { user: 'admin@example.com', action: 'PDF Sıkıştırma', time: '5 dakika önce' },
        { user: 'test@example.com', action: 'PDF Döndürme', time: '8 dakika önce' },
        { user: 'demo@example.com', action: 'Sayfa Çıkarma', time: '12 dakika önce' },
        { user: 'user2@example.com', action: 'Filigran Ekleme', time: '15 dakika önce' },
    ];

    return (
        <>
            <Stack.Screen options={{ 
                title: 'Yönetici Paneli',
                headerStyle: { backgroundColor: '#1f2937' },
                headerTintColor: '#fff'
            }} />
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Yönetici Paneli</Text>
                    <Text style={styles.headerSubtitle}>Sistem genel bakış ve yönetim</Text>
                </View>

                <View style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <View key={index} style={styles.statCard}>
                            <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                                <stat.icon size={24} color={stat.color} />
                            </View>
                            <Text style={styles.statValue}>{stat.value}</Text>
                            <Text style={styles.statTitle}>{stat.title}</Text>
                            <Text style={[styles.statChange, { color: stat.color }]}>{stat.change}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Hızlı Erişim</Text>
                    <View style={styles.quickActions}>
                        <Link href="/admin/users" asChild>
                            <TouchableOpacity style={styles.actionButton}>
                                <Users size={20} color="#3b82f6" />
                                <Text style={styles.actionText}>Kullanıcılar</Text>
                            </TouchableOpacity>
                        </Link>
                        <Link href="/admin/logs" asChild>
                            <TouchableOpacity style={styles.actionButton}>
                                <Clock size={20} color="#10b981" />
                                <Text style={styles.actionText}>Loglar</Text>
                            </TouchableOpacity>
                        </Link>
                        <Link href="/admin/settings" asChild>
                            <TouchableOpacity style={styles.actionButton}>
                                <Settings size={20} color="#f59e0b" />
                                <Text style={styles.actionText}>Ayarlar</Text>
                            </TouchableOpacity>
                        </Link>
                        <TouchableOpacity style={styles.actionButton}>
                            <Shield size={20} color="#8b5cf6" />
                            <Text style={styles.actionText}>Güvenlik</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Son Aktiviteler</Text>
                    <View style={styles.activityList}>
                        {recentActivities.map((activity, index) => (
                            <View key={index} style={styles.activityItem}>
                                <View style={styles.activityDot} />
                                <View style={styles.activityContent}>
                                    <Text style={styles.activityUser}>{activity.user}</Text>
                                    <Text style={styles.activityAction}>{activity.action}</Text>
                                </View>
                                <Text style={styles.activityTime}>{activity.time}</Text>
                            </View>
                        ))}
                    </View>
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
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6b7280',
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 16,
        gap: 16,
    },
    statCard: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 12,
        width: 'calc(25% - 12px)' as any,
        minWidth: 150,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    statIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 4,
    },
    statTitle: {
        fontSize: 13,
        color: '#6b7280',
        marginBottom: 8,
    },
    statChange: {
        fontSize: 12,
        fontWeight: '600',
    },
    section: {
        padding: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 16,
    },
    quickActions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    actionButton: {
        backgroundColor: 'white',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        gap: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    actionText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1f2937',
    },
    activityList: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6',
    },
    activityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#3b82f6',
        marginRight: 12,
    },
    activityContent: {
        flex: 1,
    },
    activityUser: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 2,
    },
    activityAction: {
        fontSize: 13,
        color: '#6b7280',
    },
    activityTime: {
        fontSize: 12,
        color: '#9ca3af',
    },
});
