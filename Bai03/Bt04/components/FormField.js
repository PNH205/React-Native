import { StyleSheet, Text, TextInput, View } from 'react-native';

// Một ô nhập: nhãn, ô nhập và lỗi nếu có
export default function FormField({ label, error, ...input }) {
  return (
    <View testID="FormField">
      <Text style={styles.label}>{label}</Text>
      <TextInput accessibilityLabel={label} placeholderTextColor="#85626D" style={[styles.input, input.multiline && styles.tall, error && styles.inputError]} {...input} />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: 7, fontSize: 16, fontWeight: '700', color: '#3B0F1E' },
  input: { minHeight: 56, paddingHorizontal: 18, borderRadius: 18, borderWidth: 2, borderColor: '#FFFFFF', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#3B0F1E', backgroundColor: '#FFFFFF' },
  tall: { minHeight: 92, paddingVertical: 14, textAlignVertical: 'top' },
  inputError: { borderColor: '#C4122F' },
  error: { marginTop: 6, fontSize: 15, fontWeight: '600', color: '#A30F27' },
});
