import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { languages } from '../data/languages';
import { INK, TEXT } from '../theme';

export default function DetailScreen({ route, navigation }) {
  const language = languages.find((item) => item.id === route.params.id);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: language.color }]} testID="DetailScreen">
      <View style={styles.frame}>
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Quay lại"
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Ionicons name="arrow-back" size={24} color={INK} />
          <Text style={styles.backText}>Quay lại</Text>
        </Pressable>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.name} accessibilityRole="header">{language.name}</Text>
          <Text style={styles.about}>{language.about}</Text>
          <View style={styles.code}>
            <Text style={styles.codeText}>{language.code}</Text>
          </View>
          <Info label="Ra mắt" value={String(language.year)} />
          <Info label="Người tạo" value={language.author} />
          <Info label="Thường dùng cho" value={language.use} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function Info({ label, value }) {
  return (
    <View style={styles.info}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center' },
  frame: { flex: 1, width: '100%', maxWidth: 560, paddingHorizontal: 22 },
  back: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 8, height: 48, marginTop: 12, paddingLeft: 14, paddingRight: 20, borderRadius: 24, backgroundColor: 'rgba(255, 255, 255, 0.5)' },
  backText: { fontSize: 16, fontWeight: '700', color: INK },
  pressed: { opacity: 0.6 },
  content: { paddingTop: 26, paddingBottom: 36 },
  name: { fontSize: 54, lineHeight: 62, fontWeight: '800', letterSpacing: -2, color: INK },
  about: { marginTop: 14, fontSize: 18, lineHeight: 28, color: INK },
  code: { marginTop: 24, marginBottom: 12, padding: 20, borderRadius: 24, backgroundColor: INK },
  codeText: { fontFamily: 'monospace', fontSize: 16, lineHeight: 24, color: TEXT },
  info: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(18, 21, 28, 0.25)' },
  label: { fontSize: 14, color: INK },
  value: { marginTop: 3, fontSize: 19, lineHeight: 26, fontWeight: '700', color: INK },
});
