import { Pressable, StyleSheet, Text } from 'react-native';
import { CORAL, INK } from '../theme';

export default function Button({ label, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { height: 60, marginTop: 8, paddingHorizontal: 28, borderRadius: 30, alignItems: 'center', justifyContent: 'center', backgroundColor: CORAL },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 18, fontWeight: '800', color: INK },
});
