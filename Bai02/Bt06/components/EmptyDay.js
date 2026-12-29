import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Thông báo khi ngày được chọn không có lịch học
export default function EmptyDay({ day }) {
  return (
    <View style={styles.box} testID="EmptyDay">
      <View style={styles.icon}>
        <Ionicons name="cafe" size={46} color="#1C1B3A" />
      </View>
      <Text style={styles.title}>Không có lịch học</Text>
      <Text style={styles.text}>{day} bạn được nghỉ. Chọn ngày có chấm màu để xem lịch.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingTop: 44, paddingHorizontal: 24 },
  icon: { width: 112, height: 112, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: '#DEDCF7' },
  title: { marginTop: 22, fontSize: 24, fontWeight: '800', color: '#1C1B3A' },
  text: { marginTop: 8, maxWidth: 290, fontSize: 16, lineHeight: 24, textAlign: 'center', color: '#5E5D7A' },
});
