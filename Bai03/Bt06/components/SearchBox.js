import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Ô tìm kiếm ghi chú
export default function SearchBox({ value, onChange }) {
  return (
    <View style={styles.box} testID="SearchBox">
      <Ionicons name="search" size={22} color="#1A1A1A" />
      <TextInput value={value} onChangeText={onChange} placeholder="Tìm ghi chú" placeholderTextColor="#5E5E5E" accessibilityLabel="Tìm ghi chú" autoCorrect={false} style={styles.input} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 54, marginHorizontal: 20, paddingHorizontal: 18, borderRadius: 27, backgroundColor: '#EFEFEF' },
  input: { flex: 1, height: '100%', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#1A1A1A' },
});
