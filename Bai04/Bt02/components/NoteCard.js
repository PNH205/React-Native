import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categoryOf, formatDate } from '../data/notes';

// Một ghi chú: mã, tiêu đề, nội dung, danh mục và ngày cập nhật
export default function NoteCard({ note, onOpen, onDelete }) {
  const { name, color } = categoryOf(note.category);
  return (
    <View style={[styles.card, { borderLeftColor: color }]} testID="NoteCard">
      <Pressable onPress={onOpen} accessibilityRole="button" accessibilityLabel={`Sửa ${note.title}`} style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>{note.title}</Text>
        {note.content !== '' && <Text style={styles.content} numberOfLines={2}>{note.content}</Text>}
        <Text style={styles.meta}>{note.id}, {name}</Text>
        <Text style={styles.meta}>Cập nhật {formatDate(note.updatedAt)}</Text>
      </Pressable>
      <Pressable onPress={onDelete} accessibilityRole="button" accessibilityLabel={`Xóa ${note.title}`} style={styles.delete}>
        <Ionicons name="trash-outline" size={23} color="#0D2B2A" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', borderLeftWidth: 14, borderRadius: 24, backgroundColor: '#FFFFFF' },
  body: { flex: 1, paddingLeft: 16, paddingVertical: 16 },
  title: { fontSize: 20, lineHeight: 26, fontWeight: '800', letterSpacing: -0.3, color: '#0D2B2A' },
  content: { marginTop: 3, marginBottom: 7, fontSize: 16, lineHeight: 23, color: '#0D2B2A' },
  meta: { fontSize: 14, lineHeight: 20, color: '#4D6665' },
  delete: { width: 54, height: 54, alignItems: 'center', justifyContent: 'center' },
});
