import { StyleSheet, Text, View } from 'react-native';

// Kích thước vùng hiển thị, hướng màn hình và hình thu nhỏ đúng tỉ lệ
export default function ScreenInfo({ width, height, landscape, columns }) {
  const scale = 96 / Math.max(width, height);
  return (
    <View style={styles.panel} testID="ScreenInfo">
      <View style={styles.texts}>
        <Text style={styles.label}>Vùng hiển thị</Text>
        <Text style={styles.size} accessibilityRole="header">{Math.round(width)} x {Math.round(height)}</Text>
        <Text style={styles.mode}>{landscape ? 'Màn hình ngang' : 'Màn hình dọc'}, {columns} cột</Text>
      </View>
      <View style={styles.space}>
        <View style={[styles.device, { width: width * scale, height: height * scale }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 24, borderRadius: 34, backgroundColor: '#161616' },
  texts: { flex: 1 },
  label: { fontSize: 16, color: '#D0D0D0' },
  size: { marginVertical: 2, fontSize: 37, lineHeight: 46, fontWeight: '800', letterSpacing: -1.2, color: '#FFFFFF' },
  mode: { fontSize: 17, fontWeight: '700', color: '#7CF5C4' },
  space: { width: 96, height: 96, alignItems: 'center', justifyContent: 'center' },
  device: { borderRadius: 9, borderWidth: 4, borderColor: '#7CF5C4' },
});
