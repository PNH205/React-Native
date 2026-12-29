import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Tiêu đề màn hình, kèm nút quay lại hoặc nút thêm
export default function ScreenTitle({ title, onBack, onAdd, addLabel }) {
  return (
    <View style={styles.row} testID="ScreenTitle">
      {onBack && (
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Quay lại" style={styles.back}>
          <Ionicons name="arrow-back" size={28} color="#1C1230" />
        </Pressable>
      )}
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      {onAdd && (
        <Pressable onPress={onAdd} accessibilityRole="button" accessibilityLabel={addLabel} style={styles.add}>
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 62, paddingHorizontal: 20 },
  back: { width: 48, height: 48, justifyContent: 'center' },
  title: { flex: 1, fontSize: 36, lineHeight: 44, fontWeight: '800', letterSpacing: -1.2, color: '#1C1230' },
  add: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 28, backgroundColor: '#4B23D1' },
});
