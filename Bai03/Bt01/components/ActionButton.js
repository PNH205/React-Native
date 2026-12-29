import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Nút thao tác: biểu tượng, nhãn và màu nhận qua props
export default function ActionButton({ label, icon, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      testID="ActionButton"
      style={({ pressed }) => [styles.button, { backgroundColor: color }, pressed && styles.pressed]}
    >
      <Ionicons name={icon} size={26} color="#231A2E" />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', gap: 14, height: 68, paddingHorizontal: 24, borderRadius: 24 },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 19, fontWeight: '800', color: '#231A2E' },
});
