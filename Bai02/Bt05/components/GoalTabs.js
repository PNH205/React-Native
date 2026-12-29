import { Pressable, StyleSheet, Text, View } from 'react-native';

// Hàng chọn mục tiêu
export default function GoalTabs({ goals, value, onChange }) {
  return (
    <View style={styles.row} testID="GoalTabs">
      {goals.map((goal) => {
        const selected = goal.id === value;
        return (
          <Pressable
            key={goal.id}
            onPress={() => onChange(goal.id)}
            accessibilityRole="radio"
            aria-checked={selected}
            style={[styles.tab, selected && styles.active]}
          >
            <Text style={[styles.text, selected && styles.textActive]}>{goal.tab}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  tab: { flex: 1, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 23, backgroundColor: 'rgba(255, 255, 255, 0.55)' },
  active: { backgroundColor: '#1D1B2E' },
  text: { fontSize: 15, fontWeight: '700', color: '#1D1B2E' },
  textActive: { color: '#FFFFFF' },
});
