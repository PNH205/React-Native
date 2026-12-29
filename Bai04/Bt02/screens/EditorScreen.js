import { useState } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { showDialog } from '../components/AppDialog';
import Button from '../components/Button';
import ScreenTitle from '../components/ScreenTitle';
import { CATEGORIES } from '../data/notes';
import useBack from '../hooks/useBack';

// note là null khi thêm mới
export default function EditorScreen({ note, notice, onSave, onClose }) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  const [category, setCategory] = useState(note?.category ?? 'study');
  const [error, setError] = useState('');

  const close = () => {
    const changed = title !== (note?.title ?? '') || content !== (note?.content ?? '') || category !== (note?.category ?? 'study');
    if (!changed) {
      onClose();
      return;
    }
    showDialog('Bỏ thay đổi?', 'Nội dung chưa lưu sẽ mất.', [
      { text: 'Viết tiếp', style: 'cancel' },
      { text: 'Bỏ', style: 'destructive', onPress: onClose },
    ]);
  };
  useBack(close);

  const submit = () => {
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề.');
      return;
    }
    Keyboard.dismiss();
    onSave({ title: title.trim(), content: content.trim(), category });
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <ScreenTitle title={note ? `Sửa ${note.id}` : 'Ghi chú mới'} onBack={close} />
      {(error || notice) !== '' && <Text style={styles.error} accessibilityLiveRegion="polite">{error || notice}</Text>}
      <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel="Danh mục">
        {CATEGORIES.map(({ id, name, color }) => (
          <Pressable
            key={id}
            onPress={() => setCategory(id)}
            accessibilityRole="radio"
            accessibilityLabel={name}
            aria-checked={category === id}
            style={[styles.category, category === id && { backgroundColor: color, borderColor: color }]}
          >
            <Text style={[styles.categoryText, category === id && styles.dark]}>{name}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.paper} testID="EditorPaper">
        <TextInput
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            setError('');
          }}
          placeholder="Tiêu đề"
          placeholderTextColor="#4D6665"
          accessibilityLabel="Tiêu đề"
          maxLength={100}
          style={[styles.input, styles.title]}
        />
        <TextInput value={content} onChangeText={setContent} placeholder="Nội dung" placeholderTextColor="#4D6665" accessibilityLabel="Nội dung" multiline style={[styles.input, styles.content]} />
      </View>
      <Button label="Lưu ghi chú" onPress={submit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  page: { flexGrow: 1, gap: 12, padding: 16 },
  error: { padding: 14, borderRadius: 20, overflow: 'hidden', fontSize: 16, fontWeight: '600', color: '#0D2B2A', backgroundColor: '#FFADAD' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  category: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 15, borderWidth: 2, borderColor: '#5E8E8B', borderRadius: 22 },
  categoryText: { fontSize: 15.5, fontWeight: '700', color: '#FFFFFF' },
  dark: { color: '#0D2B2A' },
  paper: { flex: 1, minHeight: 300, padding: 20, borderRadius: 30, backgroundColor: '#FFFFFF' },
  input: { outlineWidth: 0, outlineStyle: 'solid', color: '#0D2B2A' },
  title: { minHeight: 52, fontSize: 25, fontWeight: '800', letterSpacing: -0.5 },
  content: { flex: 1, minHeight: 200, fontSize: 18, lineHeight: 27, textAlignVertical: 'top' },
});
