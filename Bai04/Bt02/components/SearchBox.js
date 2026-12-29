import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Ô tìm ghi chú theo mã, tiêu đề hoặc nội dung
export default function SearchBox({ value, onChange }) {
  return (
    <View style={styles.box} testID="SearchBox">
      <Ionicons name="search" size={22} color="#0D2B2A" />
      <TextInput value={value} onChangeText={onChange} placeholder="Tìm ghi chú" placeholderTextColor="#4D6665" accessibilityLabel="Tìm ghi chú" autoCorrect={false} style={styles.input} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 54, paddingHorizontal: 18, borderRadius: 27, backgroundColor: '#FFFFFF' },
  input: { flex: 1, height: '100%', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#0D2B2A' },
});
