import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { showDialog } from '../components/AppDialog';
import Button from '../components/Button';
import ScreenTitle from '../components/ScreenTitle';
import { formatDate } from '../data/notes';
import useBack from '../hooks/useBack';

const describe = (backup) => {
  if (backup?.status === 'ok') return `${backup.notes.length} ghi chú, lưu lúc ${formatDate(backup.savedAt)}`;
  if (backup?.status === 'broken') return 'Bản sao lưu bị hỏng';
  return 'Chưa có bản sao lưu';
};

// Sao lưu, khôi phục và xóa toàn bộ dữ liệu
export default function DataScreen({ notes, backup, notice, onBackup, onRestore, onClear, onClose }) {
  useBack(onClose);
  const ask = (title, message, action, onYes) =>
    showDialog(title, message, [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: action, style: 'destructive', onPress: onYes },
    ]);

  // Đã có bản sao lưu thì hỏi trước khi ghi đè
  const askBackup = () => {
    if (backup?.status === 'ok') ask('Thay bản sao lưu cũ?', `Bản cũ có ${backup.notes.length} ghi chú, bản mới có ${notes.length} ghi chú.`, 'Thay', onBackup);
    else onBackup();
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.page}>
      <ScreenTitle title="Dữ liệu" onBack={onClose} />
      {notice !== '' && <Text style={styles.notice} accessibilityLiveRegion="polite">{notice}</Text>}
      <View style={styles.panel} testID="DataPanel">
        <View>
          <Text style={styles.file}>notes.json</Text>
          <Text style={styles.detail}>{notes.length} ghi chú đang dùng</Text>
        </View>
        <View>
          <Text style={styles.file}>notes-backup.json</Text>
          <Text style={styles.detail}>{describe(backup)}</Text>
        </View>
      </View>
      <Button label="Sao lưu" icon="download" disabled={notes.length === 0} onPress={askBackup} />
      <Button
        label="Khôi phục"
        icon="refresh"
        kind="plain"
        disabled={backup?.status !== 'ok'}
        onPress={() => ask('Khôi phục dữ liệu?', `${notes.length} ghi chú hiện tại sẽ được thay bằng bản sao lưu.`, 'Khôi phục', onRestore)}
      />
      <Button
        label="Xóa toàn bộ ghi chú"
        icon="trash"
        kind="danger"
        disabled={notes.length === 0}
        onPress={() => ask('Xóa toàn bộ ghi chú?', `${notes.length} ghi chú sẽ bị xóa. Bản sao lưu được giữ lại.`, 'Xóa', onClear)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  page: { gap: 12, padding: 16 },
  notice: { padding: 16, borderRadius: 22, overflow: 'hidden', fontSize: 16, lineHeight: 23, fontWeight: '600', color: '#0D2B2A', backgroundColor: '#CDEB8B' },
  panel: { gap: 22, marginBottom: 8, padding: 24, borderRadius: 34, backgroundColor: '#1F5E5B' },
  file: { fontSize: 23, lineHeight: 30, fontWeight: '800', letterSpacing: -0.4, color: '#FFFFFF' },
  detail: { marginTop: 2, fontSize: 16, lineHeight: 23, color: '#D5EBE9' },
});
