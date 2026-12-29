import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategoryPicker from '../components/CategoryPicker';
import NoteRow from '../components/NoteRow';
import SearchBox from '../components/SearchBox';
import { visibleNotes } from '../data/notes';

export default function ListScreen({ notes, onNew, onOpen, onDelete, onToggle }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const list = visibleNotes(notes, { query, category });

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">Ghi chú</Text>
        <Pressable onPress={onNew} accessibilityRole="button" accessibilityLabel="Thêm ghi chú" style={({ pressed }) => [styles.add, pressed && styles.pressed]}>
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </Pressable>
      </View>
      <SearchBox value={query} onChange={setQuery} />
      <CategoryPicker withAll value={category} onChange={setCategory} />
      <FlatList
        style={styles.list}
        data={list}
        keyExtractor={(note) => note.id}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>{notes.length === 0 ? 'Chưa có ghi chú' : 'Không tìm thấy ghi chú'}</Text>
            <Text style={styles.emptyText}>{notes.length === 0 ? 'Bấm dấu cộng để viết ghi chú đầu tiên.' : 'Thử từ khóa hoặc loại khác.'}</Text>
          </View>
        }
        ListFooterComponent={list.length > 0 && <Text style={styles.hint}>Vuốt trái để xóa, vuốt phải để đánh dấu quan trọng.</Text>}
        renderItem={({ item }) => <NoteRow note={item} onOpen={() => onOpen(item)} onDelete={() => onDelete(item)} onToggle={() => onToggle(item.id)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 14 },
  title: { fontSize: 42, lineHeight: 50, fontWeight: '800', letterSpacing: -1.5, color: '#1A1A1A' },
  add: { width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1A1A1A' },
  pressed: { transform: [{ scale: 0.92 }] },
  list: { flex: 1 },
  empty: { paddingHorizontal: 20, paddingTop: 50 },
  emptyTitle: { fontSize: 27, lineHeight: 34, fontWeight: '800', color: '#1A1A1A' },
  emptyText: { marginTop: 8, fontSize: 17, lineHeight: 25, color: '#5E5E5E' },
  hint: { padding: 20, fontSize: 15, lineHeight: 22, color: '#5E5E5E' },
});
