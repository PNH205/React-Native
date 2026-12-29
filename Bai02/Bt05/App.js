// Bài 02 - Bt05: AnimateApp, theo dõi mục tiêu với hiệu ứng động
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';
import GoalTabs from './components/GoalTabs';
import ProgressCard from './components/ProgressCard';

const GOALS = [
  { id: 'read', tab: 'Đọc sách', name: 'Đọc 4 chương sách', unit: 'chương', total: 4, color: '#FF9F7D', page: '#FFD9CB' },
  { id: 'run', tab: 'Chạy bộ', name: 'Chạy 5 km', unit: 'km', total: 5, color: '#7ADFC0', page: '#CDF3E7' },
  { id: 'words', tab: 'Từ vựng', name: 'Học 6 nhóm từ mới', unit: 'nhóm', total: 6, color: '#A8B8FF', page: '#DDE3FF' },
];

// Mỗi mục tiêu có trạng thái riêng
const START = { started: false, done: 0 };

const messageFor = (goal, { started, done }) => {
  if (!started) return '';
  if (done === 0) return 'Bắt đầu thôi!';
  if (done === goal.total) return 'Hoàn thành mục tiêu, bạn làm tốt lắm!';
  return `Còn ${goal.total - done} ${goal.unit} nữa`;
};

export default function App() {
  const [goalId, setGoalId] = useState(GOALS[0].id);
  const [progress, setProgress] = useState({});

  const goal = GOALS.find((g) => g.id === goalId);
  const current = progress[goalId] ?? START;
  const finished = current.done === goal.total;

  // Một nút cho ba việc: bắt đầu, xong một lượt, làm lại
  const press = () => {
    let next = { started: true, done: current.done + 1 };
    if (!current.started) next = { started: true, done: 0 };
    else if (finished) next = START;
    setProgress({ ...progress, [goalId]: next });
  };

  let button = { label: `Xong 1 ${goal.unit}`, icon: 'checkmark' };
  if (!current.started) button = { label: 'Bắt đầu', icon: 'play' };
  else if (finished) button = { label: 'Làm lại', icon: 'refresh' };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={[styles.screen, { backgroundColor: goal.page }]}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title} accessibilityRole="header">Mục tiêu hôm nay</Text>
          <GoalTabs goals={GOALS} value={goalId} onChange={setGoalId} />
          {/* key đổi theo mục tiêu để mỗi thẻ có hiệu ứng riêng */}
          <ProgressCard key={goal.id} goal={goal} done={current.done} />
          <AnimatedMessage text={messageFor(goal, current)} finished={finished} />
          <ActionButton {...button} onPress={press} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center' },
  scroll: { width: '100%', maxWidth: 520 },
  content: { flexGrow: 1, gap: 14, padding: 20 },
  title: { marginTop: 6, fontSize: 34, lineHeight: 41, fontWeight: '800', letterSpacing: -1, color: '#1D1B2E' },
});
