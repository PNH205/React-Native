import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { INK, PAGE } from '../theme';

// Tiêu đề và nút mở menu, giống nhau ở mọi màn hình chính
export default function TravelHeader({ title }) {
  const navigation = useNavigation();
  return (
    <View style={styles.header} testID="TravelHeader">
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      <Pressable onPress={() => navigation.dispatch(DrawerActions.openDrawer())} accessibilityRole="button" accessibilityLabel="Mở menu" style={styles.menu}>
        <Ionicons name="menu" size={28} color={INK} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, width: '100%', maxWidth: 600, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 10, backgroundColor: PAGE },
  title: { flex: 1, fontSize: 30, lineHeight: 38, fontWeight: '800', letterSpacing: -0.9, color: INK },
  menu: { width: 48, height: 48, marginRight: -10, alignItems: 'center', justifyContent: 'center' },
});
