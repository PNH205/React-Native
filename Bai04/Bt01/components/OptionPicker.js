import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, useLook } from './Look';

// Chọn một trong nhiều mục, dùng cho ngôn ngữ và cỡ chữ
export default function OptionPicker({ label, options, value, onChange }) {
  const { colors } = useLook();
  return (
    <View style={styles.box} testID="OptionPicker" accessibilityRole="radiogroup" accessibilityLabel={label}>
      <AppText size={16} color="soft">{label}</AppText>
      <View style={[styles.row, { backgroundColor: colors.page }]}>
        {options.map((option) => {
          const selected = option.id === value;
          return (
            <Pressable
              key={option.id}
              onPress={() => onChange(option.id)}
              accessibilityRole="radio"
              accessibilityLabel={option.name}
              aria-checked={selected}
              style={[styles.item, selected && { backgroundColor: colors.accent }]}
            >
              <AppText size={option.size ?? 16} bold color={selected ? 'onAccent' : 'text'}>{option.name}</AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8 },
  row: { flexDirection: 'row', padding: 5, borderRadius: 24 },
  item: { flex: 1, minHeight: 50, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
});
