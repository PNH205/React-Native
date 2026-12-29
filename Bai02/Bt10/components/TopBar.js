import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { INK } from '../theme';

export default function TopBar({ title = '', onBack, right }) {
  return (
    <View style={styles.bar}>
      <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Quay lại" style={styles.back}>
        <Ionicons name="arrow-back" size={26} color={INK} />
      </Pressable>
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10 },
  back: { width: 48, height: 48, marginLeft: -10, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontSize: 25, fontWeight: '800', letterSpacing: -0.5, color: INK },
});
