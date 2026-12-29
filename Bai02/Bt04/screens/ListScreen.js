import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LanguageCard from '../components/LanguageCard';
import { languages } from '../data/languages';
import { PAGE, TEXT } from '../theme';

export default function ListScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top']} testID="ListScreen">
      <FlatList
        data={languages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Text style={styles.title} accessibilityRole="header">Danh sách</Text>}
        renderItem={({ item }) => (
          // Truyền mã sang màn hình chi tiết qua params
          <LanguageCard language={item} onPress={() => navigation.navigate('Detail', { id: item.id })} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: 10, padding: 18, paddingBottom: 32 },
  title: { marginTop: 10, marginBottom: 8, marginLeft: 4, fontSize: 38, fontWeight: '800', letterSpacing: -1, color: TEXT },
});
