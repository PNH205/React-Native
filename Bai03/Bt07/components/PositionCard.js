import { StyleSheet, Text, View } from 'react-native';
import { formatClock, formatCoordinate } from '../data/format';

// Tọa độ hiện tại, độ chính xác và thời gian ghi nhận
export default function PositionCard({ position, error }) {
  return (
    <View style={styles.card} testID="PositionCard">
      <Text style={styles.label}>Vị trí hiện tại</Text>
      {position ? (
        <>
          <Text style={styles.coordinate}>{formatCoordinate(position)}</Text>
          <Text style={styles.detail}>Sai số khoảng {Math.round(position.accuracy)} m, ghi nhận lúc {formatClock(position.time)}</Text>
        </>
      ) : (
        <Text style={styles.detail}>{error || 'Đang tìm vị trí của bạn...'}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 22, borderRadius: 30, backgroundColor: '#FFFFFF' },
  label: { fontSize: 16, color: '#47573B' },
  coordinate: { marginTop: 4, fontSize: 27, lineHeight: 35, fontWeight: '800', letterSpacing: -0.6, fontVariant: ['tabular-nums'], color: '#17260F' },
  detail: { marginTop: 4, fontSize: 15.5, lineHeight: 22, color: '#47573B' },
});
