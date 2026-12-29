import { Pressable, StyleSheet, Text } from 'react-native';

export default function Button({ label, light, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.button, light && styles.light, pressed && styles.pressed]}>
      <Text style={[styles.label, light && styles.dark]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flex: 1, height: 60, alignItems: 'center', justifyContent: 'center', borderRadius: 20, borderWidth: 2, borderColor: '#8A1538', backgroundColor: '#8A1538' },
  light: { backgroundColor: 'transparent' },
  pressed: { opacity: 0.7 },
  label: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  dark: { color: '#8A1538' },
});
