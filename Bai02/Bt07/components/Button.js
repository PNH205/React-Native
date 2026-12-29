import { Pressable, StyleSheet, Text } from 'react-native';
import { INK, ORANGE } from '../theme';

export default function Button({ label, light, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, light && styles.light, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { height: 62, alignItems: 'center', justifyContent: 'center', borderRadius: 31, borderWidth: 2, borderColor: ORANGE, backgroundColor: ORANGE },
  light: { borderColor: INK, backgroundColor: 'transparent' },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 18, fontWeight: '800', color: INK },
});
