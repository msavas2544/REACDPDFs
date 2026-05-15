import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, ActivityIndicator, Image } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { imagesToPdf } from '@/utils/pdfHelpers';
import { Stack } from 'expo-router';
import { Plus, X, ArrowUp, ArrowDown } from 'lucide-react-native';

export default function JpgToPdfScreen() {
  const [images, setImages] = useState<DocumentPicker.DocumentPickerAsset[]>([]);
  const [processing, setProcessing] = useState(false);

  const pickImages = async () => {
    try {
      let result = await DocumentPicker.getDocumentAsync({
        type: ['image/jpeg', 'image/png', 'image/jpg'],
        multiple: true,
        copyToCacheDirectory: true
      });

      if (!result.canceled && result.assets) {
        setImages(prev => [...prev, ...result.assets]);
      }
    } catch (e) {
      console.log('Picker error', e);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const moveImage = (index: number, direction: 'up' | 'down') => {
      if (direction === 'up' && index === 0) return;
      if (direction === 'down' && index === images.length - 1) return;
      
      const newImages = [...images];
      const temp = newImages[index];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      
      newImages[index] = newImages[targetIndex];
      newImages[targetIndex] = temp;
      setImages(newImages);
  };

  const handleConvert = async () => {
    if (images.length === 0) return;
    setProcessing(true);
    try {
        const uris = images.map(f => f.uri);
        const pdfBytes = await imagesToPdf(uris);
        
        if (Platform.OS === 'web') {
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `images_to_pdf_${Date.now()}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
             alert("Dönüştürme Başarılı! (Dosya kaydetme)");
        }
    } catch (e) {
        console.error(e);
        alert("Dönüştürme hatası oluştu. Lütfen geçerli JPG/PNG dosyaları seçtiğinizden emin olun.");
    } finally {
        setProcessing(false);
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: 'JPG PDF Çevirme' }} />
      <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>JPG görüntüleri PDF'ye dönüştür</Text>
            <Text style={styles.subtitle}>
            JPG görüntülerini saniyeler içinde PDF'e dönüştürün.
            </Text>
        </View>

        {images.length === 0 ? (
           <TouchableOpacity style={styles.largeButton} onPress={pickImages}>
              <Plus size={40} color="white" />
              <Text style={styles.largeButtonText}>JPG Görüntüleri Seç</Text>
           </TouchableOpacity>
        ) : (
            <View style={styles.content}>
                <View style={styles.fileListHeader}>
                    <TouchableOpacity style={styles.addButton} onPress={pickImages}>
                         <Plus size={20} color="white" />
                         <Text style={styles.addButtonText}>Daha Fazla Ekle</Text>
                    </TouchableOpacity>
                </View>
                
                <ScrollView contentContainerStyle={styles.fileList}>
                     {images.map((file, index) => (
                        <View key={index} style={styles.listItem}>
                             <View style={styles.thumbnailContainer}>
                                 <Image source={{ uri: file.uri }} style={styles.thumbnail} />
                             </View>
                             <Text style={styles.fileName} numberOfLines={1}>{file.name}</Text>
                             
                             <View style={styles.actions}>
                                <TouchableOpacity onPress={() => moveImage(index, 'up')} disabled={index === 0}>
                                    <ArrowUp size={20} color={index === 0 ? '#ccc' : '#333'} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => moveImage(index, 'down')} disabled={index === images.length - 1}>
                                    <ArrowDown size={20} color={index === images.length - 1 ? '#ccc' : '#333'} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => removeImage(index)}>
                                    <X size={20} color="#E53935" />
                                </TouchableOpacity>
                             </View>
                        </View>
                     ))}
                </ScrollView>

                <TouchableOpacity 
                   style={[styles.actionButton, processing && styles.disabledButton]}
                   onPress={handleConvert}
                   disabled={processing}
                >
                    {processing ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.actionButtonText}>PDF'E DÖNÜŞTÜR</Text>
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
      maxWidth: 600,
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
  fileList: {
      gap: 10,
  },
  listItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
      backgroundColor: '#f9f9f9',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#eee',
  },
  thumbnailContainer: {
      width: 50,
      height: 50,
      borderRadius: 4,
      overflow: 'hidden',
      marginRight: 10,
      backgroundColor: '#ddd',
  },
  thumbnail: {
      width: '100%',
      height: '100%',
  },
  fileName: {
      flex: 1,
      fontSize: 14,
      color: '#333',
  },
  actions: {
      flexDirection: 'row',
      gap: 15,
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
