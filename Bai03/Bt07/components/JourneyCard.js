import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatClock, formatDate, formatDistance, formatDuration } from '../data/format';
import RouteMap from './RouteMap';

// Một hành trình đã lưu, có nút sao chép và xóa
export default function JourneyCard({ trip, onCopy, onDelete }) {
  return (
    <View style={styles.card} testID="JourneyCard">
      <RouteMap points={trip.points} />
      <View style={styles.row}>
        <View style={styles.texts}>
          <Text style={styles.distance}>{formatDistance(trip.meters)}</Text>
          <Text style={styles.detail}>{formatDate(trip.startedAt)}, {formatClock(trip.startedAt)}</Text>
          <Text style={styles.detail}>Đi trong {formatDuration(trip.endedAt - trip.startedAt)}</Text>
        </View>
        <IconButton icon="copy-outline" label="Sao chép hành trình" onPress={onCopy} />
        <IconButton icon="trash-outline" label="Xóa hành trình" onPress={onDelete} />
      </View>
    </View>
  );
}

function IconButton({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.button}>
      <Ionicons name={icon} size={23} color="#17260F" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14, padding: 14, borderRadius: 38, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, paddingBottom: 4 },
  texts: { flex: 1 },
  distance: { fontSize: 27, lineHeight: 34, fontWeight: '800', letterSpacing: -0.6, color: '#17260F' },
  detail: { fontSize: 15, lineHeight: 21, color: '#47573B' },
  button: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E7F0D8' },
});
