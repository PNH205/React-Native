import { StyleSheet, Text, View } from 'react-native';
import { clock } from './time';

const STATES = {
  active: 'Đang hoạt động',
  inactive: 'Tạm ngưng',
  background: 'Chạy nền',
};

// Trạng thái ứng dụng và hai thời điểm chuyển gần nhất
export default function AppStateCard({ appState, times }) {
  return (
    <View style={styles.card} testID="AppStateCard">
      <Row label="Ứng dụng" value={STATES[appState] ?? 'Không xác định'} />
      <Row label="Xuống nền lúc" value={clock(times.background)} />
      <Row label="Quay lại lúc" value={clock(times.foreground)} />
    </View>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14, padding: 24, borderRadius: 34, backgroundColor: '#E6EBEF' },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 12 },
  label: { fontSize: 17, color: '#3F4B55' },
  value: { fontSize: 17, fontWeight: '800', fontVariant: ['tabular-nums'], color: '#12191F' },
});
