import { Pressable, StyleSheet, Text } from 'react-native';
import { INK, LINE, ORANGE, PAGE } from '../theme';

// Một khung giờ: còn trống, đang chọn hoặc đã kín
export default function TimeSlot({ time, selected, taken, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={taken}
      accessibilityRole="radio"
      accessibilityLabel={taken ? `${time} đã kín` : time}
      aria-checked={selected}
      testID="TimeSlot"
      style={[styles.slot, selected && styles.selected, taken && styles.taken]}
    >
      <Text style={[styles.time, taken && styles.takenText]}>{time}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: { flexGrow: 1, flexBasis: '22%', height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 26, borderWidth: 2, borderColor: LINE, backgroundColor: PAGE },
  selected: { borderColor: ORANGE, backgroundColor: ORANGE },
  taken: { borderColor: '#F3ECE7', backgroundColor: '#F3ECE7' },
  time: { fontSize: 16, fontWeight: '700', color: INK },
  takenText: { fontWeight: '400', textDecorationLine: 'line-through', color: '#8A7568' },
});
