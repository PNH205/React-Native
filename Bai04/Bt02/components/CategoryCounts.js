import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CATEGORIES } from '../data/notes';

// Số ghi chú theo danh mục, nhấn để lọc, nhấn lần nữa để bỏ lọc
export default function CategoryCounts({ notes, selected, onSelect }) {
  return (
    <View style={styles.grid} testID="CategoryCounts">
      {CATEGORIES.map(({ id, name, color }) => {
        const count = notes.filter((n) => n.category === id).length;
        const dim = selected && selected !== id;
        return (
          <Pressable
            key={id}
            onPress={() => onSelect(selected === id ? null : id)}
            accessibilityRole="button"
            accessibilityLabel={`${name}: ${count} ghi chú`}
            aria-selected={selected === id}
            style={[styles.tile, { backgroundColor: color }, dim && styles.dim]}
          >
            <Text style={styles.count}>{count}</Text>
            <Text style={styles.name}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { flexGrow: 1, flexBasis: '45%', flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 24 },
  dim: { opacity: 0.4 },
  count: { fontSize: 34, lineHeight: 42, fontWeight: '800', letterSpacing: -1, color: '#0D2B2A' },
  name: { flex: 1, fontSize: 16, fontWeight: '700', color: '#0D2B2A' },
});
