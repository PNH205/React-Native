import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { FOAM, INK, TEAL } from '../theme';

// Hàng chọn loại địa điểm
export default function CategoryList({ categories, value, onChange }) {
  return (
    <FlatList
      horizontal
      data={categories}
      keyExtractor={(item) => item}
      showsHorizontalScrollIndicator={false}
      style={styles.list}
      contentContainerStyle={styles.row}
      testID="CategoryList"
      renderItem={({ item }) => {
        const selected = item === value;
        return (
          <Pressable onPress={() => onChange(item)} accessibilityRole="radio" accessibilityLabel={item} aria-checked={selected} style={[styles.item, selected && styles.selected]}>
            <Text style={[styles.text, selected && styles.selectedText]}>{item}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 0, marginHorizontal: -20 },
  row: { gap: 8, paddingHorizontal: 20 },
  item: { height: 46, justifyContent: 'center', paddingHorizontal: 18, borderRadius: 16, backgroundColor: FOAM },
  selected: { backgroundColor: TEAL },
  text: { fontSize: 15.5, fontWeight: '600', color: INK },
  selectedText: { color: '#FFFFFF' },
});
