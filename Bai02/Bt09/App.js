// Bài 02 - Bt09: FlashCardApp, học từ vựng bằng thẻ lật
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useEffect, useState } from 'react';
import { BackHandler, Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { decks } from './data/decks';
import DeckScreen from './screens/DeckScreen';
import StudyScreen from './screens/StudyScreen';

export default function App() {
  const [deck, setDeck] = useState(null); // null: đang ở màn hình chọn bộ từ

  // Nút quay lại của Android đưa về màn hình chọn bộ từ
  useEffect(() => {
    if (!deck || Platform.OS === 'web') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setDeck(null);
      return true;
    });
    return () => sub.remove();
  }, [deck]);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <View style={styles.frame}>
          {deck ? <StudyScreen deck={deck} onClose={() => setDeck(null)} /> : <DeckScreen decks={decks} onChoose={setDeck} />}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFE169' },
  frame: { flex: 1, width: '100%', maxWidth: 520 },
});
