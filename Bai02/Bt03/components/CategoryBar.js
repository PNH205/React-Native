import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

// Hàng chọn loại đồ uống
export default function CategoryBar({ categories, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.row} testID="CategoryBar">
      {categories.map((category) => {
        const selected = category === value;
        return (
          <Pressable
            key={category}
            onPress={() => onChange(category)}
            accessibilityRole="radio"
            aria-checked={selected}
            style={[styles.item, selected && styles.itemActive]}
          >
            <Text style={[styles.text, selected && styles.textActive]}>{category}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: { flexGrow: 0, marginHorizontal: -20 },
  row: { gap: 8, paddingHorizontal: 20 },
  item: { height: 44, justifyContent: 'center', paddingHorizontal: 18, borderRadius: 22, backgroundColor: '#F3EEF0' },
  itemActive: { backgroundColor: '#D62F4B' },
  text: { fontSize: 15, fontWeight: '600', color: '#22181C' },
  textActive: { color: '#FFFFFF' },
});
