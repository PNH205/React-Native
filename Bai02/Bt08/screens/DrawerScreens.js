import { Linking, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Page from '../components/Page';
import { useAppState } from '../data/AppState';
import { destinations } from '../data/destinations';
import { FOAM, INK, TEAL } from '../theme';

const GITHUB = 'https://github.com/PNH205';

export function AboutScreen() {
  return (
    <Page title="Giới thiệu">
      <Text style={styles.text}>TravellingApp giới thiệu {destinations.length} địa điểm du lịch ở Việt Nam. Bạn có thể lọc theo loại, xem chi tiết và lưu nơi mình thích.</Text>
      <Text style={styles.text}>Đây là bài tập 8 của Bài 2: Xây dựng giao diện ứng dụng với React Native. Hình minh họa được vẽ riêng cho bài.</Text>
    </Page>
  );
}

export function SettingsScreen() {
  const { favorites, clear, showSeason, setShowSeason } = useAppState();
  const empty = favorites.length === 0;
  return (
    <Page title="Cài đặt">
      <View style={styles.row}>
        <Text style={styles.label}>Hiện thời điểm đẹp ở trang chủ</Text>
        <Switch value={showSeason} onValueChange={setShowSeason} accessibilityLabel="Hiện thời điểm đẹp" trackColor={{ false: '#9DB3B5', true: TEAL }} thumbColor="#FFFFFF" activeThumbColor="#FFFFFF" />
      </View>
      <Pressable onPress={clear} disabled={empty} accessibilityRole="button" accessibilityLabel="Xóa danh sách yêu thích" style={[styles.row, empty && styles.disabled]}>
        <Text style={styles.label}>Xóa danh sách yêu thích</Text>
        <Text style={styles.label}>{favorites.length}</Text>
      </Pressable>
    </Page>
  );
}

export function ContactScreen() {
  return (
    <Page title="Liên hệ">
      <Text style={styles.text}>Góp ý cho ứng dụng qua trang GitHub của Phạm Ngọc Hiếu.</Text>
      <Pressable onPress={() => Linking.openURL(GITHUB)} accessibilityRole="link" accessibilityLabel="Mở GitHub" style={styles.row}>
        <Ionicons name="logo-github" size={28} color={INK} />
        <Text style={[styles.label, styles.grow]}>github.com/PNH205</Text>
        <Ionicons name="open-outline" size={22} color={INK} />
      </Pressable>
    </Page>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 18, lineHeight: 28, color: INK },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 14, minHeight: 68, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 24, backgroundColor: FOAM },
  disabled: { opacity: 0.5 },
  label: { flexShrink: 1, fontSize: 17, fontWeight: '600', color: INK },
  grow: { flex: 1 },
});
