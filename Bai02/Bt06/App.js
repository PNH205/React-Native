// Bài 02 - Bt06: ScheduleApp, thời khóa biểu cá nhân
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ClassCard from './components/ClassCard';
import DaySelector from './components/DaySelector';
import EmptyDay from './components/EmptyDay';
import Header from './components/Header';
import { lessons, student, subjects } from './data/schedule';
import { LONG, currentWeek, todayIndex } from './data/week';

const lessonsOf = (day) => lessons.filter((lesson) => lesson.day === day);

export default function App() {
  const [day, setDay] = useState(todayIndex);
  const list = lessonsOf(day); // đổi ngày thì danh sách đổi theo

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={styles.top} edges={['top']}>
        <View style={styles.frame}>
          <Header appName="ScheduleApp" student={student} />
          <DaySelector
            week={currentWeek()}
            value={day}
            today={todayIndex()}
            colorsOf={(d) => lessonsOf(d).map((lesson) => subjects[lesson.subject].color)}
            onChange={setDay}
          />
        </View>
        <View style={styles.sheet}>
          {/* key đổi theo ngày để danh sách luôn cuộn về đầu */}
          <ScrollView key={day} style={styles.frame} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.heading}>
              <Text style={styles.title} accessibilityRole="header">{LONG[day]}</Text>
              {list.length > 0 && <Text style={styles.count}>{list.length} buổi học</Text>}
            </View>
            {list.length === 0 && <EmptyDay day={LONG[day]} />}
            {list.map(({ id, subject, room, start, end }) => (
              <ClassCard key={id} {...subjects[subject]} room={room} start={start} end={end} />
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  top: { flex: 1, backgroundColor: '#2A2768' },
  frame: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  sheet: { flex: 1, borderTopLeftRadius: 34, borderTopRightRadius: 34, overflow: 'hidden', backgroundColor: '#F5F4FC' },
  content: { gap: 16, padding: 20, paddingBottom: 44 },
  heading: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6 },
  title: { fontSize: 29, fontWeight: '800', letterSpacing: -0.6, color: '#1C1B3A' },
  count: { fontSize: 15, color: '#5E5D7A' },
});
