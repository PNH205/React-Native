import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Ô tìm sinh viên theo mã hoặc họ tên
export default function SearchBox({ value, onChange }) {
  return (
    <View style={styles.box} testID="SearchBox">
      <Ionicons name="search" size={22} color="#1C1230" />
      <TextInput value={value} onChangeText={onChange} placeholder="Tìm mã hoặc họ tên" placeholderTextColor="#5A5070" accessibilityLabel="Tìm sinh viên" autoCorrect={false} style={styles.input} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 54, marginHorizontal: 20, paddingHorizontal: 18, borderWidth: 2, borderColor: '#1C1230', borderRadius: 27 },
  input: { flex: 1, height: '100%', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#1C1230' },
});
