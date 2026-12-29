import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { minutes } from '../data/week';

// Một buổi học. Buổi càng dài thì thẻ càng cao, mỗi môn có một màu
export default function ClassCard({ name, teacher, color, room, start, end }) {
  return (
    <View style={styles.row} testID="ClassCard">
      <View style={styles.time}>
        <Text style={styles.start}>{start}</Text>
        <Text style={styles.end}>{end}</Text>
      </View>
      <View style={[styles.card, { backgroundColor: color, minHeight: 40 + (minutes(end) - minutes(start)) * 0.72 }]}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.details}>
          <Detail icon="location" text={`Phòng ${room}`} />
          <Detail icon="person" text={teacher} />
        </View>
      </View>
    </View>
  );
}

function Detail({ icon, text }) {
  return (
    <View style={styles.detail}>
      <Ionicons name={icon} size={16} color="#1C1B3A" />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  time: { width: 54, justifyContent: 'space-between', paddingVertical: 4 },
  start: { fontSize: 17, fontWeight: '800', color: '#1C1B3A' },
  end: { fontSize: 15, color: '#5E5D7A' },
  card: { flex: 1, justifyContent: 'space-between', gap: 14, padding: 18, borderRadius: 24 },
  name: { fontSize: 20, lineHeight: 26, fontWeight: '800', letterSpacing: -0.3, color: '#1C1B3A' },
  details: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 6 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  text: { fontSize: 15, fontWeight: '600', color: '#1C1B3A' },
});
