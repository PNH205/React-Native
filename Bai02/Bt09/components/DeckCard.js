import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Một bộ từ vựng, trông như xấp thẻ xếp chồng
export default function DeckCard({ name, count, color, text, icon, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Học bộ ${name}`}
      style={({ pressed }) => [styles.stack, pressed && styles.pressed]}
      testID="DeckCard"
    >
      <View style={[styles.under, { backgroundColor: color }]} />
      <View style={[styles.card, { backgroundColor: color }]}>
        <View style={styles.texts}>
          <Text style={[styles.name, { color: text }]}>{name}</Text>
          <Text style={[styles.count, { color: text }]}>{count} thẻ</Text>
        </View>
        <Ionicons name={icon} size={58} color={text} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  stack: { paddingTop: 12 },
  pressed: { transform: [{ scale: 0.97 }] },
  under: { position: 'absolute', top: 0, left: 18, right: 18, height: 60, borderRadius: 26, opacity: 0.45 },
  card: { flexDirection: 'row', alignItems: 'center', minHeight: 132, padding: 24, borderRadius: 30, borderWidth: 3, borderColor: '#FFE169' },
  texts: { flex: 1 },
  name: { fontSize: 30, lineHeight: 37, fontWeight: '800', letterSpacing: -0.7 },
  count: { marginTop: 4, fontSize: 17, fontWeight: '600' },
});
