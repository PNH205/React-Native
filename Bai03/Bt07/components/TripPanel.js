import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formatDistance, formatDuration } from '../data/format';
import Button from './Button';
import RouteMap from './RouteMap';

// Hành trình đang ghi: đường đi, quãng đường và thời gian
export default function TripPanel({ trip, onStart, onFinish }) {
  const [now, setNow] = useState(Date.now());
  const startedAt = trip?.startedAt;

  // Đồng hồ chỉ chạy khi đang ghi hành trình
  useEffect(() => {
    if (!startedAt) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [startedAt]);

  if (!trip) return <Button label="Bắt đầu hành trình" icon="play" onPress={onStart} />;

  return (
    <View style={styles.panel} testID="TripPanel">
      <RouteMap points={trip.points} />
      <View style={styles.row}>
        <View>
          <Text style={styles.label}>Quãng đường</Text>
          <Text style={styles.number}>{formatDistance(trip.meters)}</Text>
        </View>
        <View>
          <Text style={styles.label}>Thời gian</Text>
          <Text style={styles.number}>{formatDuration(now - startedAt)}</Text>
        </View>
      </View>
      <Button label="Kết thúc hành trình" icon="stop" dark onPress={onFinish} />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: 16, padding: 16, borderRadius: 40, backgroundColor: '#B5D486' },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 16, paddingHorizontal: 8 },
  label: { fontSize: 16, color: '#17260F' },
  number: { fontSize: 32, lineHeight: 40, fontWeight: '800', letterSpacing: -0.9, fontVariant: ['tabular-nums'], color: '#17260F' },
});
