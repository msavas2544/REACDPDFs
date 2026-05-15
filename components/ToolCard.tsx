import React from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import { Link } from 'expo-router';
import { LucideIcon } from 'lucide-react-native';

type ToolCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color?: string;
};

export default function ToolCard({ title, description, icon: Icon, href, color = '#E53935' }: ToolCardProps) {
  return (
    <Link href={href} asChild>
      <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
        <View style={[styles.iconContainer, { backgroundColor: color }]}>
          <Icon size={44} color="white" strokeWidth={2.5} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 36,
    borderRadius: 20,
    width: Platform.OS === 'web' ? 'calc(16.666% - 16px)' as any : '48%',
    minHeight: 220,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f5f5f5',
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    backgroundColor: '#fafafa',
  },
  iconContainer: {
    width: 88,
    height: 88,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2c2c2c',
    marginBottom: 10,
    textAlign: 'center',
    lineHeight: 22,
  },
  description: {
    fontSize: 13,
    color: '#707070',
    lineHeight: 19,
    textAlign: 'center',
  },
});
