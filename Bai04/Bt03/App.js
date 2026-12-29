// Bài 04 - Bt03: StudentApp, quản lý sinh viên bằng SQLite
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppDialog, { showDialog } from './components/AppDialog';
import TabBar from './components/TabBar';
import { addClass, deleteClass, getClasses, updateClass } from './db/classes';
import { addSampleData } from './db/sample';
import { addStudent, deleteStudent, updateStudent } from './db/students';
import ClassesScreen from './screens/ClassesScreen';
import StudentForm from './screens/StudentForm';
import StudentsScreen from './screens/StudentsScreen';

const showError = (error) => {
  console.warn(error);
  showDialog('Có lỗi xảy ra', 'Cơ sở dữ liệu chưa thực hiện được thao tác này. Vui lòng thử lại.');
};

const confirmDelete = (title, message, onYes) =>
  showDialog(title, message, [
    { text: 'Hủy bỏ', style: 'cancel' },
    { text: 'Xóa', style: 'destructive', onPress: onYes },
  ]);

export default function App() {
  const [classes, setClasses] = useState(null); // null: đang mở cơ sở dữ liệu
  const [tab, setTab] = useState('students');
  const [form, setForm] = useState(null); // { student } khi mở form
  const [filter, setFilter] = useState({ query: '', classId: null, sort: 'name' });

  const refresh = async () => setClasses(await getClasses());
  const changeFilter = (part) => setFilter((old) => ({ ...old, ...part }));

  useEffect(() => {
    refresh().catch(showError);
  }, []);

  // Thay đổi dữ liệu rồi đọc lại. Danh sách sinh viên cũng truy vấn lại theo classes
  const run = async (task) => {
    try {
      await task();
      await refresh();
    } catch (error) {
      showError(error);
    }
  };

  const saveStudent = async (data) => {
    if (form.student) await updateStudent(form.student.id, data);
    else await addStudent(data);
    await refresh();
    setForm(null);
  };

  const askDeleteStudent = (student) =>
    confirmDelete('Xóa sinh viên?', `${student.fullname} (${student.code}) sẽ bị xóa khỏi danh sách.`, () => {
      setForm(null);
      run(() => deleteStudent(student.id));
    });

  const askDeleteClass = (item) => {
    if (item.total > 0) {
      showDialog('Chưa xóa được lớp', `Lớp ${item.name} còn ${item.total} sinh viên. Hãy chuyển lớp hoặc xóa các sinh viên này trước.`);
      return;
    }
    confirmDelete('Xóa lớp?', `Lớp ${item.name} sẽ bị xóa.`, () => {
      if (filter.classId === item.id) changeFilter({ classId: null });
      run(() => deleteClass(item.id));
    });
  };

  const saveClass = async (id, name) => {
    if (id) await updateClass(id, name);
    else await addClass(name);
    await refresh();
  };

  let content = null;
  if (!classes) content = <ActivityIndicator style={styles.loading} size="large" color="#4B23D1" accessibilityLabel="Đang mở cơ sở dữ liệu" />;
  else if (form) content = <StudentForm student={form.student} classes={classes} defaultClassId={filter.classId} onSave={saveStudent} onDelete={askDeleteStudent} onClose={() => setForm(null)} onError={showError} />;
  else if (tab === 'students') {
    content = (
      <StudentsScreen classes={classes} filter={filter} onFilter={changeFilter} onAdd={() => setForm({ student: null })} onOpen={(student) => setForm({ student })} onSample={() => run(addSampleData)} onError={showError} />
    );
  } else {
    const openClass = (classId) => {
      setFilter({ query: '', classId, sort: 'name' });
      setTab('students');
    };
    content = <ClassesScreen classes={classes} onOpen={openClass} onSave={saveClass} onDelete={askDeleteClass} onError={showError} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <View style={styles.frame}>
          {content}
          {classes && !form && <TabBar value={tab} onChange={setTab} />}
        </View>
        <AppDialog />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  frame: { flex: 1, width: '100%', maxWidth: 600 },
  loading: { flex: 1 },
});
