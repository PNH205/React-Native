// Bài 04 - Bt02: NotebookApp, sổ tay lưu trong tệp notes.json
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppDialog, { showDialog } from './components/AppDialog';
import { nextId } from './data/notes';
import useNotebook from './hooks/useNotebook';
import DataScreen from './screens/DataScreen';
import EditorScreen from './screens/EditorScreen';
import ListScreen from './screens/ListScreen';

export default function App() {
  const { notes, backup, notice, setNotice, saveNotes, makeBackup, restore, clear } = useNotebook();
  const [screen, setScreen] = useState({ name: 'list' }); // list, editor hoặc data

  const go = (name, note = null) => {
    setNotice('');
    setScreen({ name, note });
  };

  // Có note cũ thì sửa, không có thì thêm với mã mới
  const saveNote = async (values) => {
    const note = { id: screen.note?.id ?? nextId(notes), ...values, updatedAt: Date.now() };
    if (await saveNotes([note, ...notes.filter((n) => n.id !== note.id)])) go('list');
  };

  const askDelete = (note) =>
    showDialog('Xóa ghi chú?', `"${note.title}" sẽ bị xóa khỏi sổ tay.`, [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => saveNotes(notes.filter((n) => n.id !== note.id)) },
    ]);

  let content = <ListScreen notes={notes ?? []} notice={notice} onAdd={() => go('editor')} onOpen={(note) => go('editor', note)} onDelete={askDelete} onData={() => go('data')} />;
  if (!notes) content = <ActivityIndicator size="large" color="#FFD166" accessibilityLabel="Đang đọc sổ tay" />;
  else if (screen.name === 'editor') content = <EditorScreen note={screen.note} notice={notice} onSave={saveNote} onClose={() => go('list')} />;
  else if (screen.name === 'data') content = <DataScreen notes={notes} backup={backup} notice={notice} onBackup={makeBackup} onRestore={restore} onClear={clear} onClose={() => go('list')} />;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.screen}>
        <View style={styles.frame}>{content}</View>
        <AppDialog />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#12403E' },
  frame: { flex: 1, width: '100%', maxWidth: 600, justifyContent: 'center' },
});
