import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { INK, SOFT, SURFACE, TEXT } from '../theme';

// Một dòng trong danh sách, bấm vào để xem chi tiết
export default function LanguageCard({ language, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Xem ${language.name}`}
      testID="LanguageCard"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.logo, { backgroundColor: language.color }]}>
        <Text style={styles.short}>{language.short}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.name}>{language.name}</Text>
        <Text style={styles.use}>{language.use}</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color={SOFT} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 15, padding: 14, borderRadius: 24, backgroundColor: SURFACE },
  pressed: { transform: [{ scale: 0.98 }], opacity: 0.8 },
  logo: { width: 62, height: 62, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  short: { fontSize: 21, fontWeight: '800', color: INK },
  body: { flex: 1 },
  name: { fontSize: 19, fontWeight: '700', color: TEXT },
  use: { marginTop: 3, fontSize: 14.5, lineHeight: 20, color: SOFT },
});
