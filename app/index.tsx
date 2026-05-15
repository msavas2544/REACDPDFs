import React from 'react';
import { StyleSheet, View, ScrollView, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import ToolCard from '@/components/ToolCard';
import { 
  Combine, 
  Scissors, 
  Minimize2, 
  FileText, 
  Image as ImageIcon,
  Lock,
  Unlock,
  RotateCw,
  Stamp,
  Hash,
  Scan,
  Search,
  Crop,
  Trash2,
  FileOutput,
  Highlighter,
  BookOpen,
  FileEdit,
  Share2,
  Monitor,
  LayoutList,
  Pen,
  Layers,
  Settings,
  User,
  LogIn,
} from 'lucide-react-native';

// Section Component
const ToolSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.grid}>
      {children}
    </View>
  </View>
);

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.navbar}>
        <Text style={styles.logo}>iLovePDF Clone</Text>
        <View style={styles.navButtons}>
          <Link href="/auth/login" asChild>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navButtonText}>Giriş</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/admin" asChild>
            <TouchableOpacity style={styles.navButton}>
              <Text style={styles.navButtonText}>Kaydol</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>

      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>PDF ile ilgili her işlem</Text>
        <Text style={styles.heroSubtitle}>
          PDF dosyalarınızı kolayca düzenleyin, dönüştürün ve optimize edin
        </Text>
      </View>

      <ToolSection title="Sıkıştır ve Optimize Et">
        <ToolCard 
          title="PDF Küçültme" 
          description="Kalite kaybı olmadan dosya boyutunu azaltır."
          icon={Minimize2}
          href="/compress" 
          color="#D32F2F"
        />
      </ToolSection>

      <ToolSection title="Organize Et">
        <ToolCard 
          title="PDF Birleştirme" 
          description="Birden çok PDF'i tek dosyada birleştir."
          icon={Combine}
          href="/merge" 
          color="#1976D2"
        />
        <ToolCard 
          title="PDF Bölme" 
          description="Sayfa aralıklarını seç ve PDF'i parçalara ayır."
          icon={Scissors}
          href="/split" 
          color="#7B1FA2"
        />
        <ToolCard 
          title="PDF'i Döndür" 
          description="Sayfaları döndür ve yönünü düzelt."
          icon={RotateCw}
          href="/tools/rotate" 
          color="#00796B"
        />
        <ToolCard 
          title="Sayfaları Sil" 
          description="İstenmeyen sayfaları PDF'ten kaldır."
          icon={Trash2}
          href="/tools/delete-pages" 
          color="#C62828"
        />
        <ToolCard 
          title="Sayfaları Çıkar" 
          description="Seçilen sayfaları ayıklayıp yeni dosya yap."
          icon={FileOutput}
          href="/tools/extract-pages" 
          color="#0288D1"
        />
        <ToolCard 
          title="Sayfa Numaraları" 
          description="Sayfalara numara ekle."
          icon={Hash}
          href="/tools/page-numbers" 
          color="#5E35B1"
        />
      </ToolSection>

      <ToolSection title="Görüntüle ve Düzenle">
        <ToolCard 
          title="PDF Okuyucu" 
          description="PDF dosyalarını görüntüle ve incele."
          icon={BookOpen}
          href="/tools/pdf-reader" 
          color="#6A1B9A"
        />
        <ToolCard 
          title="Filigran Ekle" 
          description="Telif hakkı için damga veya metin ekle."
          icon={Stamp}
          href="/tools/watermark" 
          color="#00897B"
        />
         <ToolCard 
          title="Not Ekle" 
          description="Vurgula, çiz ve not al."
          icon={Highlighter}
          href="/tools/annotate-pdf" 
          color="#F57C00"
        />
        <ToolCard 
          title="PDF Kırpma" 
          description="Kenar boşluklarını kırp."
          icon={Crop}
          href="/tools/crop" 
          color="#5D4037"
        />
         <ToolCard 
          title="Form Doldur" 
          description="PDF formlarını kolayca doldur."
          icon={FileEdit}
          href="/tools/fill-form" 
          color="#303F9F"
        />
        <ToolCard 
          title="PDF Paylaş" 
          description="Link veya e-posta ile hızlıca paylaş."
          icon={Share2}
          href="/tools/share-pdf" 
          color="#0097A7"
        />
      </ToolSection>

      <ToolSection title="PDF'den Dönüştür">
        <ToolCard 
          title="PDF'den Word'e" 
          description="Düzenlenebilir DOCX formatına çevir."
          icon={FileText}
          href="/tools/pdf-to-word" 
          color="#2196F3"
        />
        <ToolCard 
          title="PDF'den Excel'e" 
          description="Tabloları XLS formatına aktar."
          icon={LayoutList}
          href="/tools/pdf-to-excel" 
          color="#4CAF50"
        />
        <ToolCard 
          title="PDF Kırpma" 
          description="Kenar boşluklarını kırp."
          icon={Crop}
          href="/tools/crop" 
          color="#5D4037"
        />
        <ToolCard 
          title="Filigran Ekle" 
          description="Telif hakkı için damga veya metin ekle."
          icon={Stamp}
          href="/tools/watermark" 
        />
         <ToolCard 
          title="Not Ekle" 
          description="Vurgula, çiz ve not al."
          icon={Highlighter}
          href="/tools/annotate-pdf" 
        />
         <ToolCard 
          title="Form Doldur" 
          description="PDF formlarını kolayca doldur."
          icon={FileEdit}
          href="/tools/fill-form" 
        />
        <ToolCard 
          title="PDF Paylaş" 
          description="Link veya e-posta ile hızlıca paylaş."
          icon={Share2}
          href="/tools/share-pdf" 
        />
      </ToolSection>

      <ToolSection title="PDF'den Dönüştür">
        <ToolCard 
          title="PDF'den Word'e" 
          description="Düzenlenebilir DOCX formatına çevir."
          icon={FileText}
          href="/tools/pdf-to-word" 
          color="#2196F3"
        />
        <ToolCard 
          title="PDF'den Excel'e" 
          description="Tabloları XLS formatına aktar."
          icon={LayoutList}
          href="/tools/pdf-to-excel" 
          color="#4CAF50"
        />
        <ToolCard 
          title="PDF'den JPG'e" 
          description="Sayfaları resim olarak kaydet."
          icon={ImageIcon}
          href="/tools/pdf-to-jpg" 
          color="#E91E63"
        />
      </ToolSection>

      <ToolSection title="PDF'ye Dönüştür">
        <ToolCard 
          title="Word'den PDF'e" 
          description="DOCX dosyalarını PDF yap."
          icon={FileText}
          href="/tools/word-to-pdf" 
          color="#2196F3"
        />
        <ToolCard 
          title="Excel'den PDF'e" 
          description="Tabloları PDF'e çevir."
          icon={LayoutList}
          href="/tools/excel-to-pdf" 
          color="#4CAF50"
        />
        <ToolCard 
          title="JPG'den PDF'e" 
          description="Resimleri birleştirip PDF yap."
          icon={ImageIcon}
          href="/jpg-to-pdf" 
          color="#E91E63"
        />
      </ToolSection>

      <ToolSection title="OCR ve Güvenlik">
        <ToolCard 
          title="OCR PDF" 
          description="Taranmış belgeleri aranabilir yap."
          icon={Search}
          href="/ocr" 
          color="#FF6F00"
        />
        <ToolCard 
          title="PDF İmzala" 
          description="Elektronik imza ekle."
          icon={Pen}
          href="/tools/sign-pdf" 
          color="#303F9F"
        />
        <ToolCard 
          title="Şifre Kaldır" 
          description="PDF kilidini aç."
          icon={Unlock}
          href="/tools/unlock" 
          color="#388E3C"
        />
        <ToolCard 
          title="PDF Koru" 
          description="Şifre ile erişimi kısıtla."
          icon={Lock}
          href="/tools/protect" 
          color="#C62828"
        />
      </ToolSection>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 60,
    backgroundColor: '#ffffff',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 20,
    backgroundColor: '#E53935',
  },
  logo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
  },
  navButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  navButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  navButtonText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
  },
  adminButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 6,
    borderRadius: 8,
    backgroundColor: '#3b82f6',
  },
  adminButtonText: {
    fontSize: 14,
    color: 'white',
    fontWeight: '600',
  },
  heroSection: {
    paddingVertical: 60,
    paddingHorizontal: 24,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  heroTitle: {
    fontSize: 44,
    fontWeight: '700',
    color: '#2c2c2c',
    textAlign: 'center',
    marginBottom: 16,
    maxWidth: 800,
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#666666',
    textAlign: 'center',
    maxWidth: 700,
    lineHeight: 28,
  },
  section: {
    width: '100%',
    maxWidth: 1600,
    marginTop: 60,
    paddingHorizontal: 60,
    alignSelf: 'center',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c2c2c',
    marginBottom: 36,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
});
