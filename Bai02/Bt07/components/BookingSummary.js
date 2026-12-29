import { Image, StyleSheet, Text, View } from 'react-native';
import { describe } from '../data/dates';
import { formatPrice } from '../data/services';
import { INK } from '../theme';

// Tóm tắt lịch hẹn
export default function BookingSummary({ service, date, time, customer }) {
  const rows = [
    ['Khách hàng', customer],
    ['Ngày', describe(date).full],
    ['Giờ', time],
    ['Thời lượng', `${service.minutes} phút`],
    ['Giá', formatPrice(service.price)],
  ];
  return (
    <View style={[styles.box, { backgroundColor: service.color }]} testID="BookingSummary">
      <View style={styles.top}>
        <Text style={styles.name}>{service.name}</Text>
        <Image source={service.image} style={styles.image} resizeMode="contain" />
      </View>
      {rows.map(([label, value]) => (
        <View key={label} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 24, borderRadius: 36 },
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  name: { flex: 1, fontSize: 29, lineHeight: 36, fontWeight: '800', letterSpacing: -0.7, color: INK },
  image: { width: 104, height: 104 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 18, paddingVertical: 11, borderTopWidth: 1, borderTopColor: 'rgba(42, 20, 8, 0.2)' },
  label: { fontSize: 16, color: INK },
  value: { flexShrink: 1, fontSize: 16, fontWeight: '800', textAlign: 'right', color: INK },
});
