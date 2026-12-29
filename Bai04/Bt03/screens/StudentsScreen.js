import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import ChipBar from '../components/ChipBar';
import ScreenTitle from '../components/ScreenTitle';
import SearchBox from '../components/SearchBox';
import StudentRow from '../components/StudentRow';
import { getStudents } from '../db/students';

const SORTS = [
  { id: 'name', name: 'Tên A đến Z' },
  { id: 'scoreDown', name: 'Điểm cao trước' },
  { id: 'scoreUp', name: 'Điểm thấp trước' },
];

export default function StudentsScreen({ classes, filter, onFilter, onAdd, onOpen, onSample, onError }) {
  const [students, setStudents] = useState(null);
  const { query, classId, sort } = filter;

  // Đổi điều kiện thì truy vấn lại. active bỏ qua kết quả của lần truy vấn cũ
  useEffect(() => {
    let active = true;
    getStudents({ query, classId, sort })
      .then((rows) => active && setStudents(rows))
      .catch(onError);
    return () => {
      active = false;
    };
  }, [query, classId, sort, classes, onError]);

  if (classes.length === 0) {
    return (
      <View style={styles.start}>
        <Text style={styles.startTitle}>Chưa có dữ liệu</Text>
        <Text style={styles.startText}>Tạo lớp đầu tiên trong mục Lớp học, hoặc nạp 3 lớp và 20 sinh viên mẫu để dùng thử.</Text>
        <Button label="Nạp dữ liệu mẫu" onPress={onSample} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScreenTitle title="Sinh viên" onAdd={onAdd} addLabel="Thêm sinh viên" />
      <SearchBox value={query} onChange={(value) => onFilter({ query: value })} />
      <ChipBar label="Lọc theo lớp" items={[{ id: null, name: 'Tất cả lớp' }, ...classes]} value={classId} onChange={(value) => onFilter({ classId: value })} />
      <ChipBar label="Sắp xếp" items={SORTS} value={sort} onChange={(value) => onFilter({ sort: value })} />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={students ?? []}
        keyExtractor={(student) => String(student.id)}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListHeaderComponent={students && <Text style={styles.count}>{students.length} sinh viên</Text>}
        renderItem={({ item }) => <StudentRow student={item} onPress={() => onOpen(item)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, gap: 10, paddingTop: 10 },
  list: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 20 },
  count: { paddingTop: 4, fontSize: 16, color: '#5A5070' },
  start: { flex: 1, justifyContent: 'center', gap: 14, padding: 24 },
  startTitle: { fontSize: 38, lineHeight: 46, fontWeight: '800', letterSpacing: -1.2, color: '#1C1230' },
  startText: { marginBottom: 10, fontSize: 18, lineHeight: 27, color: '#5A5070' },
});
