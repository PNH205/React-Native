import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Tên ứng dụng và tên sinh viên
export default function Header({ appName, student }) {
  return (
    <View style={styles.header} testID="Header">
      <View style={styles.logo}>
        <Ionicons name="calendar-clear" size={24} color="#1C1B3A" />
      </View>
      <View style={styles.texts}>
        <Text style={styles.app}>{appName}</Text>
        <Text style={styles.student}>{student}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 18 },
  logo: { width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC24B' },
  texts: { flex: 1 },
  app: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#FFFFFF' },
  student: { fontSize: 15, lineHeight: 21, color: '#D6D5EE' },
});
