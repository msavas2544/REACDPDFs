import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Users, Search, Ban, CheckCircle, Mail, Calendar } from 'lucide-react-native';

export default function UsersManagement() {
    const [searchQuery, setSearchQuery] = useState('');

    const users = [
        { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet@example.com', status: 'active', joined: '15 Ocak 2024', files: 45 },
        { id: 2, name: 'Ayşe Demir', email: 'ayse@example.com', status: 'active', joined: '20 Şubat 2024', files: 32 },
        { id: 3, name: 'Mehmet Kaya', email: 'mehmet@example.com', status: 'blocked', joined: '5 Mart 2024', files: 12 },
        { id: 4, name: 'Fatma Öz', email: 'fatma@example.com', status: 'active', joined: '10 Nisan 2024', files: 67 },
        { id: 5, name: 'Ali Çelik', email: 'ali@example.com', status: 'active', joined: '25 Mayıs 2024', files: 28 },
    ];

    return (
        <>
            <Stack.Screen options={{ 
                title: 'Kullanıcı Yönetimi',
                headerStyle: { backgroundColor: '#1f2937' },
                headerTintColor: '#fff'
            }} />
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <Users size={32} color="#3b82f6" />
                    <Text style={styles.headerTitle}>Kullanıcı Yönetimi</Text>
                    <Text style={styles.headerSubtitle}>Toplam {users.length} kullanıcı</Text>
                </View>

                <View style={styles.searchContainer}>
                    <Search size={20} color="#6b7280" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Kullanıcı ara..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <View style={styles.usersList}>
                    {users.map((user) => (
                        <View key={user.id} style={styles.userCard}>
                            <View style={styles.userAvatar}>
                                <Text style={styles.userAvatarText}>{user.name.charAt(0)}</Text>
                            </View>
                            <View style={styles.userInfo}>
                                <Text style={styles.userName}>{user.name}</Text>
                                <View style={styles.userMeta}>
                                    <Mail size={14} color="#6b7280" />
                                    <Text style={styles.userEmail}>{user.email}</Text>
                                </View>
                                <View style={styles.userMeta}>
                                    <Calendar size={14} color="#6b7280" />
                                    <Text style={styles.userDate}>Katılım: {user.joined}</Text>
                                </View>
                                <Text style={styles.userFiles}>{user.files} dosya işlendi</Text>
                            </View>
                            <View style={styles.userActions}>
                                <View style={[styles.statusBadge, user.status === 'active' ? styles.statusActive : styles.statusBlocked]}>
                                    {user.status === 'active' ? (
                                        <CheckCircle size={16} color="#10b981" />
                                    ) : (
                                        <Ban size={16} color="#ef4444" />
                                    )}
                                    <Text style={[styles.statusText, user.status === 'active' ? styles.statusActiveText : styles.statusBlockedText]}>
                                        {user.status === 'active' ? 'Aktif' : 'Engelli'}
                                    </Text>
                                </View>
                                <TouchableOpacity style={styles.actionButton}>
                                    <Text style={styles.actionButtonText}>Detay</Text>
                                </TouchableOpacity>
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
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        margin: 16,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 14,
        fontSize: 15,
    },
    usersList: {
        padding: 16,
        gap: 12,
    },
    userCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    userAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#3b82f6',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    userAvatarText: {
        fontSize: 24,
        fontWeight: '700',
        color: 'white',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 4,
    },
    userMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 2,
    },
    userEmail: {
        fontSize: 13,
        color: '#6b7280',
    },
    userDate: {
        fontSize: 12,
        color: '#9ca3af',
    },
    userFiles: {
        fontSize: 12,
        color: '#3b82f6',
        marginTop: 4,
        fontWeight: '500',
    },
    userActions: {
        gap: 8,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        gap: 4,
    },
    statusActive: {
        backgroundColor: '#d1fae5',
    },
    statusBlocked: {
        backgroundColor: '#fee2e2',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    statusActiveText: {
        color: '#10b981',
    },
    statusBlockedText: {
        color: '#ef4444',
    },
    actionButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    actionButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1f2937',
    },
});
