import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Flashcard from '../components/Flashcard';
import ProgressBar from '../components/ProgressBar';
import ResultSummary from '../components/ResultSummary';
import StudyControls from '../components/StudyControls';

export default function StudyScreen({ deck, onClose }) {
  const [cards, setCards] = useState(deck.cards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [marks, setMarks] = useState({}); // từ: 'known' hoặc 'review'

  const card = cards[index];
  const go = (next) => {
    setFlipped(false);
    setIndex(next);
  };
  // Đánh giá xong thì chuyển luôn sang thẻ kế tiếp
  const mark = (value) => {
    setMarks({ ...marks, [card.word]: value });
    go(index + 1);
  };
  const reviewAgain = () => {
    setCards(cards.filter((c) => marks[c.word] === 'review'));
    setMarks({});
    go(0);
  };
  const countOf = (value) => cards.filter((c) => marks[c.word] === value).length;

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {card ? (
        <>
          <View style={styles.top}>
            <Text style={styles.name} accessibilityRole="header">{deck.name}</Text>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Đóng" style={styles.close}>
              <Ionicons name="close" size={26} color="#17130A" />
            </Pressable>
          </View>
          <ProgressBar current={index + 1} total={cards.length} color={deck.color} />
          {/* key đổi theo từ nên thẻ mới luôn bắt đầu ở mặt tiếng Anh */}
          <Flashcard key={card.word} {...card} color={deck.color} text={deck.text} flipped={flipped} onFlip={() => setFlipped(!flipped)} />
          <StudyControls
            mark={marks[card.word]}
            isFirst={index === 0}
            isLast={index === cards.length - 1}
            onMark={mark}
            onBack={() => go(index - 1)}
            onNext={() => go(index + 1)}
          />
        </>
      ) : (
        <ResultSummary total={cards.length} known={countOf('known')} review={countOf('review')} onReview={reviewAgain} onChoose={onClose} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: 18, padding: 20 },
  top: { flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, fontSize: 28, fontWeight: '800', letterSpacing: -0.6, color: '#17130A' },
  close: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: '#FFFFFF' },
});
