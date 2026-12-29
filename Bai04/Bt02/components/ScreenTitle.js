import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Tiêu đề màn hình, có thể kèm nút quay lại và các nút bên phải
export default function ScreenTitle({ title, onBack, children }) {
  return (
    <View style={styles.row} testID="ScreenTitle">
      {onBack && (
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Quay lại" style={styles.back}>
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </Pressable>
      )}
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 62 },
  back: { width: 48, height: 48, justifyContent: 'center' },
  title: { flex: 1, fontSize: 34, lineHeight: 42, fontWeight: '800', letterSpacing: -1.1, color: '#FFFFFF' },
});
