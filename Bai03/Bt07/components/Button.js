import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Button({ label, icon, dark, onPress }) {
  const color = dark ? '#FFFFFF' : '#17260F';
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.button, dark && styles.dark, pressed && styles.pressed]}>
      {icon && <Ionicons name={icon} size={24} color={color} />}
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 64, borderRadius: 22, backgroundColor: '#FF8A5C' },
  dark: { backgroundColor: '#17260F' },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 19, fontWeight: '800' },
});
