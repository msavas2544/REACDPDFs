import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { mergePdfs } from '@/utils/pdfHelpers';
import { Stack } from 'expo-router';
import { Plus, X } from 'lucide-react-native';

export default function MergeScreen() {
  const [files, setFiles] = useState<DocumentPicker.DocumentPickerAsset[]>([]);
  const [processing, setProcessing] = useState(false);

  const pickDocument = async () => {
    try {
      let result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        multiple: true,
        copyToCacheDirectory: true
      });

      if (!result.canceled && result.assets) {
        setFiles(prev => [...prev, ...result.assets]);
      }
    } catch (e) {
      console.log('Picker error', e);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    setProcessing(true);
    try {
        const uris = files.map(f => f.uri);
        const mergedBytes = await mergePdfs(uris);
        
        if (Platform.OS === 'web') {
            const blob = new Blob([mergedBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `merged_${Date.now()}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
             alert("Başarılı! (Native dosya kaydetme mantığı buraya eklenecek)");
        }
    } catch (e) {
        console.error(e);
        alert("Birleştirme hatası oluştu.");
    } finally {
        setProcessing(false);
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: 'PDF Birleştir' }} />
      <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>PDF dosyalarını birleştir</Text>
            <Text style={styles.subtitle}>
            PDFleri birleştirmek için sırasıyla seçin.
            </Text>
        </View>

        {files.length === 0 ? (
           <TouchableOpacity style={styles.largeButton} onPress={pickDocument}>
              <Plus size={40} color="white" />
              <Text style={styles.largeButtonText}>PDF Dosyalarını Seç</Text>
           </TouchableOpacity>
        ) : (
            <View style={styles.content}>
                <View style={styles.fileListHeader}>
                    <TouchableOpacity style={styles.addButton} onPress={pickDocument}>
                         <Plus size={20} color="white" />
                         <Text style={styles.addButtonText}>Daha Fazla Ekle</Text>
                    </TouchableOpacity>
                </View>
                
                <ScrollView contentContainerStyle={styles.fileGrid}>
                     {files.map((file, index) => (
                        <View key={index} style={styles.fileCard}>
                             <View style={styles.fileIcon}>
                                <Text style={styles.pdfBadge}>PDF</Text>
                             </View>
                             <Text style={styles.fileName} numberOfLines={2}>{file.name}</Text>
                             <TouchableOpacity style={styles.removeButton} onPress={() => removeFile(index)}>
                                <X size={20} color="#666" />
                             </TouchableOpacity>
                        </View>
                     ))}
                </ScrollView>

                <TouchableOpacity 
                   style={[styles.actionButton, (processing || files.length < 2) && styles.disabledButton]}
                   onPress={handleMerge}
                   disabled={files.length < 2 || processing}
                >
                    {processing ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.actionButtonText}>PDF BİRLEŞTİR</Text>
                    )}
                </TouchableOpacity>
            </View>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 20,
  },
  header: {
      marginBottom: 30,
      alignItems: 'center',
  },
  title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#333',
      marginBottom: 10,
  },
  subtitle: {
      fontSize: 16,
      color: '#666',
  },
  largeButton: {
      backgroundColor: '#E53935',
      paddingHorizontal: 40,
      paddingVertical: 20,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
      marginTop: 50,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 5,
      elevation: 6,
  },
  largeButtonText: {
      color: 'white',
      fontSize: 22,
      fontWeight: 'bold',
  },
  content: {
      flex: 1,
      width: '100%',
      maxWidth: 800,
  },
  fileListHeader: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginBottom: 15,
  },
  addButton: {
      backgroundColor: '#444',
      flexDirection: 'row',
      padding: 10,
      borderRadius: 5,
      alignItems: 'center',
      gap: 5,
  },
  addButtonText: {
      color: 'white',
      fontWeight: 'bold',
  },
  fileGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 15,
      justifyContent: 'center',
  },
  fileCard: {
      width: 140,
      height: 180,
      backgroundColor: '#f5f5f5',
      borderRadius: 8,
      padding: 10,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#ddd',
      position: 'relative',
  },
  fileIcon: {
      width: 60,
      height: 80,
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '#ccc',
      marginBottom: 10,
      alignItems: 'center',
      justifyContent: 'center',
  },
  pdfBadge: {
      color: '#E53935',
      fontWeight: 'bold',
  },
  fileName: {
      fontSize: 12,
      textAlign: 'center',
      color: '#333',
  },
  removeButton: {
      position: 'absolute',
      right: 5,
      top: 5,
      padding: 2,
      backgroundColor: 'rgba(255,255,255,0.8)',
      borderRadius: 10,
  },
  actionButton: {
      backgroundColor: '#E53935',
      padding: 20,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 20,
      marginBottom: 20,
  },
  disabledButton: {
      backgroundColor: '#e57373',
      opacity: 0.8,
  },
  actionButtonText: {
      color: 'white',
      fontSize: 20,
      fontWeight: 'bold',
  }
});
