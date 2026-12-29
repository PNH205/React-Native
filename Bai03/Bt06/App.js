// Bài 03 - Bt06: OfflineNoteApp, quản lý ghi chú không cần mạng
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppDialog, { showDialog } from './components/AppDialog';
import { emptyNote } from './data/notes';
import { load, remove, save } from './data/storage';
import EditorScreen, { DRAFT_KEY } from './screens/EditorScreen';
import ListScreen from './screens/ListScreen';

const NOTES_KEY = 'notes';

export default function App() {
  const [notes, setNotes] = useState(null); // null: đang đọc từ bộ nhớ
  const [editing, setEditing] = useState(null); // { original, draft }

  // Mở ứng dụng: đọc ghi chú, nếu còn bản đang soạn thì mở lại
  useEffect(() => {
    Promise.all([load(NOTES_KEY, []), load(DRAFT_KEY, null)]).then(([saved, draft]) => {
      setNotes(saved);
      if (draft) setEditing({ original: saved.find((n) => n.id === draft.id) ?? emptyNote(), draft });
    });
  }, []);

  // Cập nhật danh sách và ghi xuống bộ nhớ. Trả về false nếu không ghi được
  const update = async (next) => {
    try {
      await save(NOTES_KEY, next);
      setNotes(next);
      return true;
    } catch {
      showDialog('Chưa lưu được', 'Bộ nhớ thiết bị gặp lỗi. Vui lòng thử lại.');
      return false;
    }
  };

  const close = () => {
    setEditing(null);
    remove(DRAFT_KEY).catch(() => {});
  };

  const saveNote = async (note) => {
    const done = { important: false, ...note, id: note.id ?? String(Date.now()), updatedAt: Date.now() };
    if (await update([done, ...notes.filter((n) => n.id !== done.id)])) close();
  };

  const askDelete = (note) =>
    showDialog('Xóa ghi chú?', `"${note.title || note.content.slice(0, 40)}" sẽ bị xóa khỏi thiết bị.`, [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => update(notes.filter((n) => n.id !== note.id)) },
    ]);

  const toggle = (id) => update(notes.map((n) => (n.id === id ? { ...n, important: !n.important } : n)));

  let content = (
    <ListScreen notes={notes ?? []} onNew={() => setEditing({ original: emptyNote() })} onOpen={(note) => setEditing({ original: note })} onDelete={askDelete} onToggle={toggle} />
  );
  if (!notes) content = <ActivityIndicator size="large" color="#1A1A1A" accessibilityLabel="Đang đọc ghi chú" />;
  else if (editing) content = <EditorScreen {...editing} onSave={saveNote} onClose={close} />;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <View style={styles.frame}>{content}</View>
        <AppDialog />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  frame: { flex: 1, width: '100%', maxWidth: 600, justifyContent: 'center' },
});
