import { StyleSheet, Text, View } from 'react-native';
import { INK, SUN, TEAL } from '../theme';

// Thông tin cá nhân
export default function ProfileInfo({ name, rows }) {
  return (
    <View style={styles.card} testID="ProfileInfo">
      <View style={styles.avatar}>
        <Text style={styles.initial}>{name.split(' ').pop().charAt(0)}</Text>
      </View>
      <Text style={styles.name}>{name}</Text>
      {rows.map(([label, value]) => (
        <View key={label} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 26, borderRadius: 36, backgroundColor: TEAL },
  avatar: { width: 92, height: 92, borderRadius: 46, alignItems: 'center', justifyContent: 'center', backgroundColor: SUN },
  initial: { fontSize: 42, fontWeight: '800', color: INK },
  name: { marginTop: 18, marginBottom: 14, fontSize: 32, lineHeight: 39, fontWeight: '800', letterSpacing: -0.9, color: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 14, paddingVertical: 9 },
  label: { fontSize: 16, color: '#D2EBEA' },
  value: { flexShrink: 1, fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
