import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatScore } from '../db/validate';

// Thống kê của một lớp: số sinh viên và điểm trung bình
export default function ClassCard({ item, onOpen, onEdit, onDelete }) {
  return (
    <View style={styles.card} testID="ClassCard">
      <Pressable onPress={onOpen} accessibilityRole="button" accessibilityLabel={`Xem sinh viên lớp ${item.name}`}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.row}>
          <Text style={styles.average}>{item.total > 0 ? formatScore(item.average) : 'Trống'}</Text>
          <Text style={styles.detail}>{item.total > 0 ? `điểm trung bình\n${item.total} sinh viên` : 'Chưa có sinh viên'}</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.bar, { width: `${(item.average ?? 0) * 10}%` }]} />
        </View>
      </Pressable>
      <View style={styles.actions}>
        <IconButton icon="pencil" label={`Đổi tên lớp ${item.name}`} onPress={onEdit} />
        <IconButton icon="trash" label={`Xóa lớp ${item.name}`} onPress={onDelete} />
      </View>
    </View>
  );
}

function IconButton({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.icon}>
      <Ionicons name={icon} size={21} color="#1C1230" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 22, borderRadius: 34, backgroundColor: '#D4F53C' },
  name: { paddingRight: 104, fontSize: 21, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#1C1230' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 14 },
  average: { fontSize: 50, lineHeight: 60, fontWeight: '800', letterSpacing: -2, color: '#1C1230' },
  detail: { flex: 1, fontSize: 16, lineHeight: 22, color: '#1C1230' },
  track: { height: 10, marginTop: 12, borderRadius: 5, overflow: 'hidden', backgroundColor: '#B5D42A' },
  bar: { height: 10, borderRadius: 5, backgroundColor: '#4B23D1' },
  actions: { position: 'absolute', top: 12, right: 12, flexDirection: 'row', gap: 4 },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: '#E6FA8A' },
});
