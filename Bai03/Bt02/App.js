// Bài 03 - Bt02: ClipboardApp, sao chép và dán văn bản
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ActionBar from './components/ActionBar';
import Notice from './components/Notice';
import PastedCard from './components/PastedCard';
import TextEditor from './components/TextEditor';

export default function App() {
  const [text, setText] = useState('');
  const [pasted, setPasted] = useState('');
  const [notice, setNotice] = useState({ text: '' });

  const change = (value) => {
    setText(value);
    setNotice({ text: '' });
  };

  const copy = async () => {
    if (!text.trim()) {
      setNotice({ text: 'Bạn chưa nhập nội dung để sao chép.', error: true });
      return;
    }
    Keyboard.dismiss(); // ẩn bàn phím để thấy thông báo
    try {
      await Clipboard.setStringAsync(text);
      setNotice({ text: 'Đã sao chép vào Clipboard.' });
    } catch {
      setNotice({ text: 'Thiết bị không cho phép sao chép.', error: true });
    }
  };

  const paste = async () => {
    Keyboard.dismiss();
    try {
      const value = await Clipboard.getStringAsync();
      setPasted(value);
      setNotice(value ? { text: 'Đã dán từ Clipboard.' } : { text: 'Clipboard đang trống.', error: true });
    } catch {
      setNotice({ text: 'Thiết bị không cho phép đọc Clipboard.', error: true });
    }
  };

  const clear = () => {
    if (!text && !pasted) {
      setNotice({ text: 'Chưa có nội dung để xóa.', error: true });
      return;
    }
    setText('');
    setPasted('');
    setNotice({ text: 'Đã xóa nội dung.' });
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
          <Text style={styles.title} accessibilityRole="header">Sao chép văn bản</Text>
          <TextEditor value={text} onChange={change} />
          <Notice {...notice} />
          <ActionBar onCopy={copy} onPaste={paste} onClear={clear} />
          <PastedCard text={pasted} onUse={() => change(pasted)} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#D3ECF9' },
  scroll: { width: '100%', maxWidth: 560 },
  content: { gap: 16, padding: 20, paddingBottom: 40 },
  title: { marginTop: 8, fontSize: 31, fontWeight: '800', letterSpacing: -0.8, color: '#1B2A3A' },
});
