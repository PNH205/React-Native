import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

// Hàng chọn cuộn ngang, dùng để lọc lớp và sắp xếp
export default function ChipBar({ label, items, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={styles.scroll} contentContainerStyle={styles.row} accessibilityRole="radiogroup" accessibilityLabel={label} testID="ChipBar">
      {items.map((item) => (
        <Pressable key={String(item.id)} onPress={() => onChange(item.id)} accessibilityRole="radio" accessibilityLabel={item.name} aria-checked={item.id === value} style={[styles.chip, item.id === value && styles.active]}>
          <Text style={[styles.text, item.id === value && styles.activeText]}>{item.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0 },
  row: { gap: 8, paddingHorizontal: 20 },
  chip: { height: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 22, backgroundColor: '#EFEBF8' },
  active: { backgroundColor: '#4B23D1' },
  text: { fontSize: 15.5, fontWeight: '700', color: '#1C1230' },
  activeText: { color: '#FFFFFF' },
});
