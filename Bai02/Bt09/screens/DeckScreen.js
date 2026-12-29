import { ScrollView, StyleSheet, Text } from 'react-native';
import DeckCard from '../components/DeckCard';

// Màn hình chọn bộ từ vựng
export default function DeckScreen({ decks, onChoose }) {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title} accessibilityRole="header">Học bộ từ nào?</Text>
      {decks.map((deck) => (
        <DeckCard key={deck.id} {...deck} count={deck.cards.length} onPress={() => onChoose(deck)} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16, padding: 20, paddingBottom: 40 },
  title: { marginTop: 14, marginBottom: 6, fontSize: 42, lineHeight: 50, fontWeight: '800', letterSpacing: -1.4, color: '#17130A' },
});
