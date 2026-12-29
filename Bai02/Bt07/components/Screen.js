import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { INK, PAGE } from '../theme';

// Khung chung: nút quay lại, nội dung cuộn được và nút chính ở đáy
export default function Screen({ title, onBack, footer, color = PAGE, children }) {
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: color }]}>
      <View style={styles.frame}>
        {onBack && (
          <View style={styles.bar}>
            <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Quay lại" style={styles.back}>
              <Ionicons name="arrow-back" size={26} color={INK} />
            </Pressable>
            <Text style={styles.title} accessibilityRole="header">{title}</Text>
          </View>
        )}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
          {children}
        </ScrollView>
        {footer && <View style={styles.footer}>{footer}</View>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center' },
  frame: { flex: 1, width: '100%', maxWidth: 560 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8 },
  back: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontSize: 20, fontWeight: '800', color: INK },
  scroll: { flex: 1 },
  content: { gap: 18, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 28 },
  footer: { gap: 10, paddingHorizontal: 20, paddingVertical: 12 },
});
