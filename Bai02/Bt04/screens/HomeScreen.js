import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { languages } from '../data/languages';
import { INK, LIME, PAGE, SOFT, TEXT } from '../theme';

const featured = languages.slice(0, 3);

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top']} testID="HomeScreen">
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title} accessibilityRole="header">Học ngôn ngữ nào trước?</Text>
        <Text style={styles.intro}>Xem nhanh {languages.length} ngôn ngữ lập trình: ai tạo ra, dùng làm gì và cú pháp trông ra sao.</Text>

        <Pressable
          onPress={() => navigation.navigate('Danh sách')}
          accessibilityRole="button"
          accessibilityLabel="Xem danh sách"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Xem danh sách</Text>
          <Ionicons name="arrow-forward" size={22} color={INK} />
        </Pressable>

        <Text style={styles.heading}>Dễ bắt đầu</Text>
        <View style={styles.featured}>
          {featured.map((language, index) => (
            <Pressable
              key={language.id}
              onPress={() => navigation.navigate('Detail', { id: language.id })}
              accessibilityRole="button"
              accessibilityLabel={`Mở ${language.name}`}
              style={({ pressed }) => [styles.tile, index === 0 && styles.tileWide, { backgroundColor: language.color }, pressed && styles.pressed]}
            >
              <Text style={styles.tileShort}>{language.short}</Text>
              <Text style={styles.tileName}>{language.name}, {language.year}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 22, paddingBottom: 32 },
  title: { marginTop: 14, fontSize: 43, lineHeight: 49, fontWeight: '800', letterSpacing: -1.4, color: TEXT },
  intro: { marginTop: 14, fontSize: 17, lineHeight: 26, color: SOFT },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 64, marginTop: 24, paddingHorizontal: 24, borderRadius: 32, backgroundColor: LIME },
  buttonText: { fontSize: 18, fontWeight: '800', color: INK },
  pressed: { transform: [{ scale: 0.97 }] },
  heading: { marginTop: 32, marginBottom: 14, fontSize: 23, fontWeight: '800', color: TEXT },
  featured: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { flexGrow: 1, flexBasis: '45%', height: 132, justifyContent: 'space-between', padding: 18, borderRadius: 28 },
  tileWide: { flexBasis: '100%' },
  tileShort: { fontSize: 42, lineHeight: 48, fontWeight: '800', letterSpacing: -1, color: INK },
  tileName: { fontSize: 16, fontWeight: '600', color: INK },
});
