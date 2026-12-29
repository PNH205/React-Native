import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

// Một môn học và tiến độ, nhận dữ liệu qua props
export default function CourseCard({ name, done, total, icon, color }) {
  const percent = Math.round((done / total) * 100);
  const finished = done === total;
  return (
    <View style={styles.card} testID="CourseCard">
      <View style={[styles.icon, { backgroundColor: color }]}>
        <Ionicons name={icon} size={24} color="#FFFFFF" />
      </View>
      <View style={styles.body}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.lessons}>{finished ? `Đã học xong ${total} bài` : `Đã học ${done} trên ${total} bài`}</Text>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
        </View>
      </View>
      <Text style={styles.percent}>{percent}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 24, backgroundColor: '#FFFFFF' },
  icon: { width: 54, height: 54, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
  name: { fontSize: 17, lineHeight: 23, fontWeight: '700', color: '#131A33' },
  lessons: { marginTop: 2, fontSize: 14, color: '#535C7A' },
  track: { height: 8, marginTop: 10, borderRadius: 4, overflow: 'hidden', backgroundColor: '#E3E7F3' },
  fill: { height: '100%', borderRadius: 4 },
  percent: { width: 50, fontSize: 16, fontWeight: '800', textAlign: 'right', color: '#131A33' },
});
