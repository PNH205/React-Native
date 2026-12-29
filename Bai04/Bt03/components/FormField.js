import { StyleSheet, Text, TextInput, View } from 'react-native';

// Một ô nhập: nhãn, ô nhập và lỗi nếu có
export default function FormField({ label, error, ...input }) {
  return (
    <View testID="FormField">
      <Text style={styles.label}>{label}</Text>
      <TextInput accessibilityLabel={label} placeholderTextColor="#6B6180" style={[styles.input, error && styles.inputError]} {...input} />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: 6, fontSize: 16, fontWeight: '700', color: '#1C1230' },
  input: { height: 56, paddingHorizontal: 18, borderWidth: 2, borderColor: '#EFEBF8', borderRadius: 20, outlineWidth: 0, outlineStyle: 'solid', fontSize: 18, color: '#1C1230', backgroundColor: '#EFEBF8' },
  inputError: { borderColor: '#B3261E' },
  error: { marginTop: 5, fontSize: 15, fontWeight: '600', color: '#B3261E' },
});
