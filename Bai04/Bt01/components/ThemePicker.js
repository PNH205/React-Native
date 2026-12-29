import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DARK, LIGHT } from '../data/settings';
import { AppText, useLook } from './Look';

// Hai ô xem trước giao diện sáng và tối
export default function ThemePicker({ dark, onChange }) {
  const { colors, t } = useLook();
  const themes = [
    { value: false, name: t.light, icon: 'sunny', look: LIGHT },
    { value: true, name: t.dark, icon: 'moon', look: DARK },
  ];
  return (
    <View style={styles.row} testID="ThemePicker" accessibilityRole="radiogroup" accessibilityLabel={t.theme}>
      {themes.map(({ value, name, icon, look }) => (
        <Pressable
          key={name}
          onPress={() => onChange(value)}
          accessibilityRole="radio"
          accessibilityLabel={name}
          aria-checked={dark === value}
          style={[styles.tile, { backgroundColor: look.surface, borderColor: dark === value ? colors.accent : look.surface }]}
        >
          <Ionicons name={icon} size={38} color={look.accent} />
          <AppText size={20} bold style={{ color: look.text }}>{name}</AppText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  tile: { flex: 1, minHeight: 132, justifyContent: 'space-between', padding: 20, borderWidth: 4, borderRadius: 34 },
});
