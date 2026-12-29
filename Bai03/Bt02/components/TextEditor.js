import { StyleSheet, Text, TextInput, View } from 'react-native';

// Ô nhập văn bản như tờ giấy kẹp trên bìa, có số ký tự
export default function TextEditor({ value, onChange }) {
  const count = [...value].length; // đếm đúng cả biểu tượng cảm xúc
  return (
    <View style={styles.board} testID="TextEditor">
      <View style={styles.clip} />
      <View style={styles.paper}>
        <TextInput
          value={value}
          onChangeText={onChange}
          multiline
          placeholder="Nhập nội dung cần sao chép"
          placeholderTextColor="#5F6F80"
          accessibilityLabel="Nội dung văn bản"
          style={styles.input}
        />
        <Text style={styles.count}>{count} ký tự</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: { marginTop: 14, padding: 14, paddingTop: 30, borderRadius: 34, backgroundColor: '#B5652F' },
  clip: { position: 'absolute', zIndex: 1, top: -14, alignSelf: 'center', width: 130, height: 44, borderRadius: 14, backgroundColor: '#1B2A3A' },
  paper: { minHeight: 236, padding: 18, borderRadius: 22, backgroundColor: '#FFFFFF' },
  input: { flex: 1, minHeight: 160, outlineWidth: 0, outlineStyle: 'solid', fontSize: 19, lineHeight: 28, textAlignVertical: 'top', color: '#1B2A3A' },
  count: { marginTop: 10, fontSize: 17, fontWeight: '800', textAlign: 'right', color: '#1B2A3A' },
});
