import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

// Tên cửa hàng và số món đã chọn
export default function Header({ count }) {
  return (
    <View style={styles.header} testID="Header">
      <View style={styles.titles}>
        <Text style={styles.title} accessibilityRole="header">Hôm nay uống gì?</Text>
        <Text style={styles.subtitle}>Bấm dấu cộng để chọn món</Text>
      </View>
      <View style={styles.bag} accessible accessibilityLabel={`Đã chọn ${count} món`}>
        <Ionicons name="bag-handle" size={22} color="#22181C" />
        <Text style={styles.count}>{count}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 16, paddingBottom: 18 },
  titles: { flex: 1 },
  title: { fontSize: 30, lineHeight: 37, fontWeight: '800', letterSpacing: -0.7, color: '#22181C' },
  subtitle: { marginTop: 4, fontSize: 15, color: '#665A5F' },
  bag: { flexDirection: 'row', alignItems: 'center', gap: 7, height: 48, paddingHorizontal: 16, borderRadius: 24, backgroundColor: '#FFC9D3' },
  count: { fontSize: 17, fontWeight: '800', color: '#22181C' },
});
