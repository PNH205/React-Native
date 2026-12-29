import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PAGE } from '../theme';
import TravelHeader from './TravelHeader';

// Khung chung cho các màn hình có tiêu đề và nội dung cuộn
export default function Page({ title, edges = ['top', 'bottom'], children }) {
  return (
    <SafeAreaView style={styles.screen} edges={edges}>
      <TravelHeader title={title} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center', gap: 16, padding: 20, paddingTop: 10, paddingBottom: 36 },
});
