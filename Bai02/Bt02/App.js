// Bài 02 - Bt02: LearningApp, trang chủ ứng dụng học tập
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import BottomMenu from './components/BottomMenu';
import CourseCard from './components/CourseCard';
import Header from './components/Header';
import StatCard from './components/StatCard';
import { courses, student } from './data/courses';

export default function App() {
  const [tab, setTab] = useState('home');

  // Các con số được tính từ danh sách môn học
  const finished = courses.filter((c) => c.done === c.total).length;
  const lessons = courses.reduce((sum, c) => sum + c.done, 0);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.top} edges={['top']}>
        <View style={styles.page}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            <Header student={student} />
            <View style={styles.stats}>
              <StatCard value={courses.length} label="Môn đang học" color="#FFD23F" />
              <StatCard value={finished} label="Môn đã xong" color="#8CE8C3" />
              <StatCard value={lessons} label="Bài đã học" color="#FFB3A1" />
            </View>
            <Text style={styles.heading} accessibilityRole="header">Môn học của bạn</Text>
            <View style={styles.list}>
              {courses.map(({ id, ...course }) => (
                <CourseCard key={id} {...course} />
              ))}
            </View>
          </ScrollView>
          <SafeAreaView edges={['bottom']} style={styles.bottom}>
            <BottomMenu active={tab} onChange={setTab} />
          </SafeAreaView>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  top: { flex: 1, alignItems: 'center', backgroundColor: '#2447F9' },
  page: { flex: 1, width: '100%', maxWidth: 560, backgroundColor: '#EEF1FA' },
  content: { paddingBottom: 28 },
  // Các ô thống kê nằm chồng lên mép dưới của Header
  stats: { flexDirection: 'row', gap: 10, marginTop: -52, paddingHorizontal: 18 },
  heading: { marginTop: 26, marginBottom: 12, paddingHorizontal: 22, fontSize: 23, fontWeight: '800', color: '#131A33' },
  list: { gap: 10, paddingHorizontal: 18 },
  bottom: { backgroundColor: '#FFFFFF' },
});
