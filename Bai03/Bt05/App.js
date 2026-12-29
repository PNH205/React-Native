// Bài 03 - Bt05: DeviceStateApp, giám sát trạng thái ứng dụng và mạng
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppStateCard from './components/AppStateCard';
import EventHistory from './components/EventHistory';
import NetworkCard from './components/NetworkCard';
import useDeviceState from './hooks/useDeviceState';

export default function App() {
  const { appState, network, times, events } = useDeviceState();

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <NetworkCard network={network} />
          <AppStateCard appState={appState} times={times} />
          <EventHistory events={events} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  scroll: { width: '100%', maxWidth: 540 },
  content: { gap: 14, padding: 16, paddingBottom: 40 },
});
