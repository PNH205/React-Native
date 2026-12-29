import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { INK, LIME, PAGE, SOFT, SURFACE, TEXT } from '../theme';

const ROWS = [
  ['Mã sinh viên', 'CDCNTT18B12'],
  ['Lớp', 'CDCNTT18B'],
  ['GitHub', 'PNH205'],
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top']} testID="ProfileScreen">
      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>H</Text>
        </View>
        <Text style={styles.name} accessibilityRole="header">Phạm Ngọc Hiếu</Text>
        <View style={styles.box}>
          {ROWS.map(([label, value]) => (
            <View key={label} style={styles.row}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.value}>{value}</Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 22 },
  avatar: { width: 112, height: 112, marginTop: 22, borderRadius: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: LIME },
  initial: { fontSize: 54, fontWeight: '800', color: INK },
  name: { marginTop: 20, fontSize: 36, lineHeight: 43, fontWeight: '800', letterSpacing: -1, color: TEXT },
  box: { marginTop: 24, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 26, backgroundColor: SURFACE },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 15 },
  label: { fontSize: 16, color: SOFT },
  value: { flexShrink: 1, fontSize: 16, fontWeight: '700', color: TEXT },
});
