import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { describe } from '../data/dates';
import { INK, LINE, ORANGE, PAGE, SOFT } from '../theme';

// Hàng chọn ngày, cuộn ngang được
export default function DateSelector({ dates, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.row} testID="DateSelector">
      {dates.map((key) => {
        const { weekday, day, month } = describe(key);
        const selected = key === value;
        return (
          <Pressable
            key={key}
            onPress={() => onChange(key)}
            accessibilityRole="radio"
            accessibilityLabel={`${weekday} ngày ${day} tháng ${month}`}
            aria-checked={selected}
            style={[styles.day, selected && styles.selected]}
          >
            <Text style={[styles.small, selected && styles.dark]}>{weekday}</Text>
            <Text style={styles.number}>{day}</Text>
            <Text style={[styles.small, selected && styles.dark]}>Tháng {month}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0, marginHorizontal: -20 },
  row: { gap: 10, paddingHorizontal: 20 },
  day: { width: 88, alignItems: 'center', paddingVertical: 14, borderRadius: 26, borderWidth: 2, borderColor: LINE, backgroundColor: PAGE },
  selected: { borderColor: ORANGE, backgroundColor: ORANGE },
  number: { fontSize: 29, lineHeight: 36, fontWeight: '800', color: INK },
  small: { fontSize: 14, color: SOFT },
  dark: { fontWeight: '600', color: INK },
});
