import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategoryCounts from '../components/CategoryCounts';
import NoteCard from '../components/NoteCard';
import ScreenTitle from '../components/ScreenTitle';
import SearchBox from '../components/SearchBox';
import { findNotes } from '../data/notes';

export default function ListScreen({ notes, notice, onAdd, onOpen, onDelete, onData }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(null);
  const list = findNotes(notes, query, category);

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={list}
      keyExtractor={(note) => note.id}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.header}>
          <ScreenTitle title="Sổ tay">
            <Pressable onPress={onData} accessibilityRole="button" accessibilityLabel="Sao lưu và khôi phục" style={styles.icon}>
              <Ionicons name="archive" size={24} color="#FFFFFF" />
            </Pressable>
            <Pressable onPress={onAdd} accessibilityRole="button" accessibilityLabel="Thêm ghi chú" style={[styles.icon, styles.add]}>
              <Ionicons name="add" size={32} color="#0D2B2A" />
            </Pressable>
          </ScreenTitle>
          {notice !== '' && <Text style={styles.notice} accessibilityLiveRegion="polite">{notice}</Text>}
          <CategoryCounts notes={notes} selected={category} onSelect={setCategory} />
          <SearchBox value={query} onChange={setQuery} />
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.empty}>{notes.length === 0 ? 'Sổ tay đang trống. Bấm dấu cộng để viết ghi chú đầu tiên.' : 'Không có ghi chú phù hợp.'}</Text>
      }
      renderItem={({ item }) => <NoteCard note={item} onOpen={() => onOpen(item)} onDelete={() => onDelete(item)} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  content: { gap: 10, padding: 16, paddingBottom: 40 },
  header: { gap: 12, marginBottom: 6 },
  icon: { width: 54, height: 54, alignItems: 'center', justifyContent: 'center', borderRadius: 27, backgroundColor: '#1F5E5B' },
  add: { backgroundColor: '#FFD166' },
  notice: { padding: 16, borderRadius: 22, overflow: 'hidden', fontSize: 16, lineHeight: 23, color: '#0D2B2A', backgroundColor: '#FFE9B8' },
  empty: { paddingTop: 18, fontSize: 18, lineHeight: 27, color: '#FFFFFF' },
});
