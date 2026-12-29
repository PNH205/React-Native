import { useEffect, useRef, useState } from 'react';
import { AppState, BackHandler, Keyboard, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { showDialog } from '../components/AppDialog';
import CategoryPicker from '../components/CategoryPicker';
import { colorOf } from '../data/notes';
import { save } from '../data/storage';

export const DRAFT_KEY = 'draft';

const same = (a, b) => a.title === b.title && a.content === b.content && a.category === b.category;

// original: bản đã lưu (hoặc ghi chú rỗng), draft: nội dung đang soạn được khôi phục
export default function EditorScreen({ original, draft, onSave, onClose }) {
  const [note, setNote] = useState(draft ?? original);
  const [message, setMessage] = useState(draft ? 'Đã khôi phục nội dung đang soạn.' : '');

  const latest = useRef(note);
  latest.current = note;

  const change = (part) => {
    setNote((old) => ({ ...old, ...part }));
    setMessage('');
  };

  // Chuyển ứng dụng xuống nền thì lưu lại nội dung đang soạn
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active' && !same(latest.current, original)) save(DRAFT_KEY, latest.current).catch(() => {});
    });
    return () => sub.remove();
  }, [original]);

  const close = () => {
    if (same(latest.current, original)) {
      onClose();
      return;
    }
    showDialog('Bỏ thay đổi?', 'Nội dung chưa lưu sẽ mất.', [
      { text: 'Viết tiếp', style: 'cancel' },
      { text: 'Bỏ', style: 'destructive', onPress: onClose },
    ]);
  };

  // Nút quay lại của Android
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      closeRef.current();
      return true;
    });
    return () => sub.remove();
  }, []);

  const submit = () => {
    if (!note.title.trim() && !note.content.trim()) {
      setMessage('Vui lòng nhập tiêu đề hoặc nội dung.');
      return;
    }
    Keyboard.dismiss();
    onSave({ ...note, title: note.title.trim(), content: note.content.trim() });
  };

  const copy = async () => {
    const text = [note.title, note.content].filter((t) => t.trim()).join('\n');
    if (!text) {
      setMessage('Chưa có nội dung để sao chép.');
      return;
    }
    Keyboard.dismiss();
    try {
      await Clipboard.setStringAsync(text);
      setMessage('Đã sao chép ghi chú.');
    } catch {
      setMessage('Thiết bị không cho phép sao chép.');
    }
  };

  // Nội dung dán được nối vào cuối ghi chú
  const paste = async () => {
    try {
      const text = await Clipboard.getStringAsync();
      if (text) setNote((old) => ({ ...old, content: old.content ? `${old.content}\n${text}` : text }));
      setMessage(text ? 'Đã dán từ Clipboard.' : 'Clipboard đang trống.');
    } catch {
      setMessage('Thiết bị không cho phép đọc Clipboard.');
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colorOf(note.category) }]} testID="EditorScreen">
      <View style={styles.bar}>
        <IconButton icon="arrow-back" label="Quay lại" onPress={close} />
        <View style={styles.space} />
        <IconButton icon="copy-outline" label="Sao chép" onPress={copy} />
        <IconButton icon="clipboard-outline" label="Dán" onPress={paste} />
        <Pressable onPress={submit} accessibilityRole="button" accessibilityLabel="Lưu" style={({ pressed }) => [styles.save, pressed && styles.pressed]}>
          <Text style={styles.saveText}>Lưu</Text>
        </Pressable>
      </View>
      {message !== '' && <Text style={styles.message} accessibilityLiveRegion="polite">{message}</Text>}
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        <TextInput value={note.title} onChangeText={(title) => change({ title: title.replace(/\n/g, ' ') })} multiline submitBehavior="blurAndSubmit" placeholder="Tiêu đề" placeholderTextColor="#4D4D4D" accessibilityLabel="Tiêu đề" maxLength={100} style={[styles.input, styles.title]} />
        <TextInput value={note.content} onChangeText={(content) => change({ content })} placeholder="Viết ghi chú ở đây" placeholderTextColor="#4D4D4D" accessibilityLabel="Nội dung" multiline style={[styles.input, styles.text]} />
      </ScrollView>
      <View style={styles.categories}>
        <CategoryPicker value={note.category} onChange={(category) => change({ category })} />
      </View>
    </View>
  );
}

function IconButton({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.icon}>
      <Ionicons name={icon} size={26} color="#1A1A1A" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 12, paddingVertical: 10 },
  space: { flex: 1 },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  save: { height: 48, justifyContent: 'center', marginLeft: 6, paddingHorizontal: 24, borderRadius: 24, backgroundColor: '#1A1A1A' },
  pressed: { opacity: 0.7 },
  saveText: { fontSize: 17, fontWeight: '800', color: '#FFFFFF' },
  message: { marginHorizontal: 20, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 18, overflow: 'hidden', fontSize: 15.5, fontWeight: '600', color: '#1A1A1A', backgroundColor: 'rgba(255, 255, 255, 0.6)' },
  scroll: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 10, paddingBottom: 20 },
  input: { outlineWidth: 0, outlineStyle: 'solid', color: '#1A1A1A' },
  title: { minHeight: 56, marginBottom: 8, overflow: 'hidden', fieldSizing: 'content', fontSize: 32, lineHeight: 40, fontWeight: '800', letterSpacing: -0.9 },
  text: { flex: 1, minHeight: 220, fontSize: 19, lineHeight: 29, textAlignVertical: 'top' },
  categories: { paddingVertical: 12, backgroundColor: '#FFFFFF' },
});
