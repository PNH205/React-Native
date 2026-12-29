import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TYPES = {
  wifi: 'Wi-Fi',
  cellular: 'Mạng di động',
  ethernet: 'Mạng dây',
  bluetooth: 'Bluetooth',
  vpn: 'VPN',
  wimax: 'WiMAX',
};

const typeOf = ({ online, type }) => {
  if (!online) return 'Không có';
  // Trình duyệt trên máy tính không cho biết loại mạng
  return TYPES[type] ?? 'Không xác định';
};

// Trạng thái mạng: nền xanh khi có mạng, nền đỏ khi mất mạng
export default function NetworkCard({ network }) {
  const online = network?.online;
  let title = 'Đang kiểm tra mạng';
  if (network) title = online ? 'Có kết nối mạng' : 'Mất kết nối mạng';
  return (
    <View style={[styles.card, network && (online ? styles.online : styles.offline)]} testID="NetworkCard" accessibilityLiveRegion="polite">
      <Ionicons name={network && !online ? 'cloud-offline' : 'globe'} size={86} color="#FFFFFF" />
      <View>
        <Text style={styles.title}>{title}</Text>
        {network && <Text style={styles.type}>Loại kết nối: {typeOf(network)}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 300, justifyContent: 'space-between', padding: 28, borderRadius: 44, backgroundColor: '#4A5560' },
  online: { backgroundColor: '#0B7A43' },
  offline: { backgroundColor: '#C3202F' },
  title: { fontSize: 40, lineHeight: 47, fontWeight: '800', letterSpacing: -1.3, color: '#FFFFFF' },
  type: { marginTop: 8, fontSize: 18, color: '#FFFFFF' },
});
