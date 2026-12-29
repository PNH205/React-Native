import { StyleSheet, Text, View } from 'react-native';

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 11) return 'Chào buổi sáng,';
  if (hour < 14) return 'Chào buổi trưa,';
  if (hour < 18) return 'Chào buổi chiều,';
  return 'Chào buổi tối,';
};

// Lời chào và thông tin sinh viên
export default function Header({ student }) {
  const initial = student.name.split(' ').pop().charAt(0);
  return (
    <View style={styles.header} testID="Header">
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.greeting}>{greeting()}</Text>
          <Text style={styles.name} accessibilityRole="header">{student.name}</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.initial}>{initial}</Text>
        </View>
      </View>
      <Text style={styles.detail}>MSSV {student.id}, lớp {student.className}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 76, backgroundColor: '#2447F9' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  info: { flex: 1 },
  greeting: { fontSize: 17, color: '#FFFFFF' },
  name: { marginTop: 2, fontSize: 31, lineHeight: 38, fontWeight: '800', letterSpacing: -0.5, color: '#FFFFFF' },
  avatar: { width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD23F' },
  initial: { fontSize: 27, fontWeight: '800', color: '#131A33' },
  detail: { marginTop: 10, fontSize: 15, color: '#FFFFFF' },
});
