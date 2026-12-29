import { StyleSheet, Text, View } from 'react-native';

// Một ô thống kê: con số lớn và tên của nó
export default function StatCard({ value, label, color }) {
  return (
    <View style={[styles.card, { backgroundColor: color }]} testID="StatCard">
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minHeight: 112, justifyContent: 'space-between', padding: 15, borderRadius: 22 },
  value: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -1, color: '#131A33' },
  label: { fontSize: 14, lineHeight: 19, fontWeight: '500', color: '#131A33' },
});
