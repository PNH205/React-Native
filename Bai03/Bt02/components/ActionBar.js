import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Ba nút Sao chép, Dán và Xóa
export default function ActionBar({ onCopy, onPaste, onClear }) {
  return (
    <View style={styles.row} testID="ActionBar">
      <Action label="Sao chép" icon="copy" style={styles.copy} onPress={onCopy} />
      <Action label="Dán" icon="clipboard" onPress={onPaste} />
      <Action label="Xóa" icon="backspace" onPress={onClear} />
    </View>
  );
}

function Action({ label, icon, style, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.button, style, pressed && styles.pressed]}>
      <Ionicons name={icon} size={26} color="#1B2A3A" />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, height: 84, alignItems: 'center', justifyContent: 'center', gap: 5, borderRadius: 26, backgroundColor: '#FFFFFF' },
  copy: { flex: 1.5, backgroundColor: '#FFD166' },
  pressed: { transform: [{ scale: 0.95 }] },
  label: { fontSize: 16, fontWeight: '800', color: '#1B2A3A' },
});
