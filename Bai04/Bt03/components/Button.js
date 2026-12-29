import { Pressable, StyleSheet, Text } from 'react-native';

export default function Button({ label, danger, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.button, danger && styles.danger, pressed && styles.pressed]}>
      <Text style={[styles.label, danger && styles.dangerLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 60, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, borderRadius: 30, backgroundColor: '#4B23D1' },
  danger: { backgroundColor: '#FFE1DC' },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  dangerLabel: { color: '#8C1D13' },
});
