// Bài 03 - Bt01: AllertApp, xác nhận thao tác bằng Alert
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from './components/ActionButton';
import AppDialog, { showDialog } from './components/AppDialog';
import ResultPanel from './components/ResultPanel';

const RESULTS = {
  none: { icon: 'hand-left', title: 'Chưa có thao tác nào', detail: 'Chọn một nút bên dưới.', color: '#FFFFFF' },
  saved: { icon: 'checkmark-circle', title: 'Đã lưu thông tin', detail: 'Bạn chọn Lưu thông tin.', color: '#9BE8B8' },
  deleted: { icon: 'trash', title: 'Đã xóa dữ liệu', detail: 'Bạn chọn Đồng ý xóa.', color: '#FFA79B' },
  kept: { icon: 'shield-checkmark', title: 'Dữ liệu được giữ lại', detail: 'Bạn chọn Hủy bỏ, không có gì bị xóa.', color: '#FFE08A' },
  stayed: { icon: 'time', title: 'Tiếp tục làm việc', detail: 'Bạn chọn Hủy bỏ, phiên làm việc vẫn mở.', color: '#FFE08A' },
  ended: { icon: 'moon', title: 'Phiên làm việc đã kết thúc', detail: 'Bạn chọn Đồng ý thoát.', color: '#B9C4FF' },
};

// Hai lựa chọn Hủy bỏ và Đồng ý, mỗi lựa chọn làm một việc
const yesNo = (onYes, onNo) => [
  { text: 'Hủy bỏ', style: 'cancel', onPress: onNo },
  { text: 'Đồng ý', style: 'destructive', onPress: onYes },
];

export default function App() {
  const [result, setResult] = useState('none');

  const save = () => {
    setResult('saved');
    showDialog('Thành công', 'Thông tin đã được lưu.');
  };
  const askDelete = () =>
    showDialog('Xóa dữ liệu?', 'Dữ liệu đã xóa không thể khôi phục.', yesNo(() => setResult('deleted'), () => setResult('kept')));
  const askExit = () =>
    showDialog('Kết thúc phiên làm việc?', 'Bạn sẽ thoát khỏi phiên hiện tại.', yesNo(() => setResult('ended'), () => setResult('stayed')));

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title} accessibilityRole="header">Xác nhận thao tác</Text>
          <ResultPanel {...RESULTS[result]} />
          {result === 'ended' ? (
            <ActionButton label="Bắt đầu phiên mới" icon="play" color="#FFFFFF" onPress={() => setResult('none')} />
          ) : (
            <View style={styles.buttons}>
              <ActionButton label="Lưu thông tin" icon="save" color="#9BE8B8" onPress={save} />
              <ActionButton label="Xóa dữ liệu" icon="trash" color="#FFA79B" onPress={askDelete} />
              <ActionButton label="Thoát" icon="log-out" color="#B9C4FF" onPress={askExit} />
            </View>
          )}
        </ScrollView>
        <AppDialog />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#EADFF5' },
  scroll: { width: '100%', maxWidth: 520 },
  content: { flexGrow: 1, gap: 16, padding: 20 },
  title: { marginTop: 8, fontSize: 30, fontWeight: '800', letterSpacing: -0.8, color: '#231A2E' },
  buttons: { gap: 10 },
});
