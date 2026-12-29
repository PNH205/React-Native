import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LONG, SHORT } from '../data/week';

// Bảy ngày trong tuần. Chấm màu cho biết ngày đó học môn nào
export default function DaySelector({ week, value, today, colorsOf, onChange }) {
  return (
    <View style={styles.row} testID="DaySelector">
      {week.map((date, day) => {
        const selected = day === value;
        return (
          <Pressable
            key={day}
            onPress={() => onChange(day)}
            accessibilityRole="radio"
            accessibilityLabel={`${LONG[day]} ngày ${date.getDate()}`}
            aria-checked={selected}
            style={[styles.day, selected && styles.selected]}
          >
            <Text style={[styles.name, selected && styles.dark]}>{SHORT[day]}</Text>
            <Text style={[styles.date, day === today && styles.today, selected && styles.dark]}>{date.getDate()}</Text>
            <View style={styles.dots}>
              {colorsOf(day).map((color, i) => (
                <View key={i} style={[styles.dot, { backgroundColor: color }]} />
              ))}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 4, paddingHorizontal: 12, paddingBottom: 18 },
  day: { flex: 1, height: 84, alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
  selected: { backgroundColor: '#FFFFFF' },
  name: { fontSize: 13.5, fontWeight: '600', color: '#D6D5EE' },
  date: { marginTop: 2, fontSize: 21, lineHeight: 27, fontWeight: '800', color: '#FFFFFF' },
  today: { color: '#FFC24B' },
  dark: { color: '#1C1B3A' },
  dots: { flexDirection: 'row', gap: 3, height: 7, marginTop: 5 },
  dot: { width: 7, height: 7, borderRadius: 4 },
});
