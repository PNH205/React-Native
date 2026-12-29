import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TABS = [
  { id: 'students', name: 'Sinh viên', icon: 'people' },
  { id: 'classes', name: 'Lớp học', icon: 'school' },
];

// Chuyển giữa danh sách sinh viên và lớp học
export default function TabBar({ value, onChange }) {
  return (
    <View style={styles.bar} testID="TabBar" accessibilityRole="tablist">
      {TABS.map(({ id, name, icon }) => (
        <Pressable key={id} onPress={() => onChange(id)} accessibilityRole="tab" accessibilityLabel={name} aria-selected={id === value} style={[styles.tab, id === value && styles.active]}>
          <Ionicons name={icon} size={23} color={id === value ? '#1C1230' : '#FFFFFF'} />
          <Text style={[styles.text, id === value && styles.activeText]}>{name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', margin: 12, padding: 6, borderRadius: 34, backgroundColor: '#1C1230' },
  tab: { flex: 1, height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, borderRadius: 27 },
  active: { backgroundColor: '#D4F53C' },
  text: { fontSize: 16.5, fontWeight: '700', color: '#FFFFFF' },
  activeText: { color: '#1C1230' },
});
