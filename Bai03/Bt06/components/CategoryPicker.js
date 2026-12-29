import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { CATEGORIES } from '../data/notes';

// Chọn loại ghi chú. withAll thêm mục Tất cả để lọc danh sách
export default function CategoryPicker({ value, onChange, withAll }) {
  const items = withAll ? [{ id: 'all', name: 'Tất cả', color: '#1A1A1A' }, ...CATEGORIES] : CATEGORIES;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={styles.scroll} contentContainerStyle={styles.row} testID="CategoryPicker">
      {items.map(({ id, name, color }) => {
        const selected = id === value;
        return (
          <Pressable key={id} onPress={() => onChange(id)} accessibilityRole="radio" accessibilityLabel={name} aria-checked={selected} style={[styles.item, selected && { borderColor: '#1A1A1A', backgroundColor: color }]}>
            <Text style={[styles.text, selected && id === 'all' && styles.light]}>{name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0 },
  row: { gap: 8, paddingHorizontal: 20 },
  item: { height: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 22, borderWidth: 2, borderColor: '#D9D9D9' },
  text: { fontSize: 15.5, fontWeight: '700', color: '#1A1A1A' },
  light: { color: '#FFFFFF' },
});
