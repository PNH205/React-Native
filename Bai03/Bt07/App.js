// Bài 03 - Bt07: GPSApp, nhật ký hành trình GPS
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppDialog, { showDialog } from './components/AppDialog';
import JourneyCard from './components/JourneyCard';
import PermissionDenied from './components/PermissionDenied';
import PositionCard from './components/PositionCard';
import TripPanel from './components/TripPanel';
import { shareText } from './data/format';
import { addPoint } from './data/geo';
import { load, save } from './data/storage';
import useLocation from './hooks/useLocation';

const KEY = 'journeys';

export default function App() {
  const [trip, setTrip] = useState(null); // hành trình đang ghi
  const [history, setHistory] = useState([]);

  const { permission, position, error, ask } = useLocation((point) => setTrip((old) => old && addPoint(old, point)));

  useEffect(() => {
    load(KEY, []).then(setHistory);
  }, []);

  const update = async (next) => {
    try {
      await save(KEY, next);
      setHistory(next);
      return true;
    } catch {
      showDialog('Chưa lưu được', 'Bộ nhớ thiết bị gặp lỗi. Vui lòng thử lại.');
      return false;
    }
  };

  const start = () => {
    const empty = { id: String(Date.now()), startedAt: Date.now(), points: [], meters: 0 };
    setTrip(position ? addPoint(empty, position) : empty);
  };

  const finish = async () => {
    if (await update([{ ...trip, endedAt: Date.now() }, ...history])) setTrip(null);
  };

  const askFinish = () =>
    showDialog('Kết thúc hành trình?', 'Hành trình sẽ được lưu vào lịch sử.', [
      { text: 'Đi tiếp', style: 'cancel' },
      { text: 'Kết thúc', onPress: finish },
    ]);

  const askDelete = (id) =>
    showDialog('Xóa hành trình?', 'Hành trình đã xóa không thể khôi phục.', [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => update(history.filter((item) => item.id !== id)) },
    ]);

  const copy = async (item) => {
    try {
      await Clipboard.setStringAsync(shareText(item));
      showDialog('Đã sao chép', 'Dán vào tin nhắn để chia sẻ hành trình.');
    } catch {
      showDialog('Chưa sao chép được', 'Thiết bị không cho phép ghi vào Clipboard.');
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title} accessibilityRole="header">Nhật ký hành trình</Text>
          {permission === 'checking' && <ActivityIndicator size="large" color="#17260F" accessibilityLabel="Đang xin quyền vị trí" />}
          {permission === 'denied' && <PermissionDenied onRetry={ask} />}
          {permission === 'granted' && <PositionCard position={position} error={error} />}
          {(permission === 'granted' || trip) && <TripPanel trip={trip} onStart={start} onFinish={askFinish} />}

          <Text style={styles.heading} accessibilityRole="header">Đã đi</Text>
          {history.length === 0 && <Text style={styles.empty}>Chưa có hành trình nào được lưu.</Text>}
          {history.map((item) => (
            <JourneyCard key={item.id} trip={item} onCopy={() => copy(item)} onDelete={() => askDelete(item.id)} />
          ))}
        </ScrollView>
        <AppDialog />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#E7F0D8' },
  scroll: { width: '100%', maxWidth: 540 },
  content: { gap: 14, padding: 18, paddingBottom: 44 },
  title: { marginTop: 8, marginBottom: 4, fontSize: 34, lineHeight: 41, fontWeight: '800', letterSpacing: -1.1, color: '#17260F' },
  heading: { marginTop: 14, fontSize: 25, fontWeight: '800', letterSpacing: -0.5, color: '#17260F' },
  empty: { fontSize: 16.5, color: '#47573B' },
});
