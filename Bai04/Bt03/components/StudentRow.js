import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatScore } from '../db/validate';

// Một sinh viên, nhấn để sửa
export default function StudentRow({ student, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Sửa ${student.fullname}`} style={({ pressed }) => [styles.row, pressed && styles.pressed]} testID="StudentRow">
      <View style={styles.texts}>
        <Text style={styles.name}>{student.fullname}</Text>
        <Text style={styles.detail}>{student.code}, {student.class_name}</Text>
      </View>
      <Text style={[styles.score, student.score < 5 && styles.low]}>{formatScore(student.score)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#DDD8EA' },
  pressed: { opacity: 0.5 },
  texts: { flex: 1 },
  name: { fontSize: 19, lineHeight: 26, fontWeight: '700', color: '#1C1230' },
  detail: { fontSize: 15, lineHeight: 21, color: '#5A5070' },
  score: { minWidth: 62, paddingVertical: 8, borderRadius: 18, overflow: 'hidden', fontSize: 21, fontWeight: '800', textAlign: 'center', color: '#1C1230', backgroundColor: '#D4F53C' },
  low: { backgroundColor: '#FFC2B8' },
});
