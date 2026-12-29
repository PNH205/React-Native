import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { clock } from './time';

const EVENTS = {
  background: { text: 'Chuyển xuống nền', icon: 'arrow-down', color: '#4A5560' },
  foreground: { text: 'Quay lại ứng dụng', icon: 'arrow-up', color: '#1257B8' },
  online: { text: 'Có mạng trở lại', icon: 'globe', color: '#0B7A43' },
  offline: { text: 'Mất kết nối mạng', icon: 'cloud-offline', color: '#C3202F' },
};

// Năm sự kiện gần nhất, mới nhất ở trên
export default function EventHistory({ events }) {
  return (
    <View style={styles.list} testID="EventHistory">
      <Text style={styles.title} accessibilityRole="header">Sự kiện gần đây</Text>
      {events.length === 0 && <Text style={styles.empty}>Chưa có sự kiện. Thử thoát ra màn hình chính hoặc tắt mạng.</Text>}
      {events.map(({ id, type, at }) => (
        <View key={id} style={styles.row} testID="Event">
          <View style={[styles.icon, { backgroundColor: EVENTS[type].color }]}>
            <Ionicons name={EVENTS[type].icon} size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.text}>{EVENTS[type].text}</Text>
          <Text style={styles.time}>{clock(at)}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 14, paddingHorizontal: 8 },
  title: { marginTop: 10, fontSize: 24, fontWeight: '800', letterSpacing: -0.5, color: '#12191F' },
  empty: { fontSize: 16.5, lineHeight: 25, color: '#3F4B55' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  icon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, fontSize: 17, fontWeight: '600', color: '#12191F' },
  time: { fontSize: 16, fontVariant: ['tabular-nums'], color: '#3F4B55' },
});
