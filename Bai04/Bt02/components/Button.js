import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// kind: primary, plain hoặc danger
export default function Button({ label, icon, kind = 'primary', disabled, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      aria-disabled={disabled}
      style={({ pressed }) => [styles.button, styles[kind], disabled && styles.disabled, pressed && styles.pressed]}
    >
      {icon && <Ionicons name={icon} size={23} color="#0D2B2A" />}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 58, paddingHorizontal: 22, borderRadius: 29 },
  primary: { backgroundColor: '#FFD166' },
  plain: { backgroundColor: '#FFFFFF' },
  danger: { backgroundColor: '#FFADAD' },
  disabled: { opacity: 0.45 },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 18, fontWeight: '800', color: '#0D2B2A' },
});
