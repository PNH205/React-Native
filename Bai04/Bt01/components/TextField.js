import { StyleSheet, TextInput, View } from 'react-native';
import { AppText, useLook } from './Look';

// Ô nhập gồm nhãn, ô nhập và lỗi nếu có
export default function TextField({ label, error, ...input }) {
  const { colors, scale } = useLook();
  return (
    <View style={styles.field} testID="TextField">
      <AppText size={16} color="soft">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        style={[styles.input, { fontSize: 19 * scale, color: colors.text, borderColor: error ? colors.error : colors.soft }]}
        {...input}
      />
      {error && <AppText size={15} color="error">{error}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 4 },
  input: { minHeight: 50, borderBottomWidth: 2, outlineWidth: 0, outlineStyle: 'solid', fontWeight: '700' },
});
