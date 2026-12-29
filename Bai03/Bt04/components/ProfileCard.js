import { StyleSheet, Text, View } from 'react-native';
import Button from './Button';

// Hồ sơ đã lưu, trình bày như thẻ sinh viên
export default function ProfileCard({ profile, onEdit, onDelete }) {
  const rows = [
    ['Mã sinh viên', profile.studentId],
    ['Lớp', profile.className],
    ['Email', profile.email],
    ['Sở thích', profile.hobby || 'Chưa nhập'],
  ];
  return (
    <View style={styles.page} testID="ProfileCard">
      <View style={styles.card}>
        <View style={styles.top}>
          <View style={styles.photo}>
            <Text style={styles.initial}>{profile.name.split(/\s+/).pop().charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.name} accessibilityRole="header">{profile.name}</Text>
        </View>
        <View style={styles.rows}>
          {rows.map(([label, value]) => (
            <View key={label}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.value}>{value}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.buttons}>
        <Button label="Xóa hồ sơ" light onPress={onDelete} />
        <Button label="Cập nhật" onPress={onEdit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: 18, paddingTop: 12 },
  card: { borderRadius: 38, overflow: 'hidden', backgroundColor: '#FFFFFF' },
  top: { gap: 18, padding: 26, backgroundColor: '#8A1538' },
  photo: { width: 108, height: 128, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFB8C6' },
  initial: { fontSize: 60, fontWeight: '800', color: '#3B0F1E' },
  name: { fontSize: 36, lineHeight: 43, fontWeight: '800', letterSpacing: -1.1, color: '#FFFFFF' },
  rows: { gap: 16, padding: 26 },
  label: { fontSize: 15, color: '#75505C' },
  value: { marginTop: 2, fontSize: 19, lineHeight: 26, fontWeight: '700', color: '#3B0F1E' },
  buttons: { flexDirection: 'row', gap: 10 },
});
