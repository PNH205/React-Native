import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const ITEMS = [
  { key: 'home', label: 'Trang chủ', icon: 'home' },
  { key: 'courses', label: 'Môn học', icon: 'book' },
  { key: 'calendar', label: 'Lịch học', icon: 'calendar' },
  { key: 'profile', label: 'Cá nhân', icon: 'person' },
];

// Menu giả lập: chỉ đổi mục đang chọn, chưa chuyển màn hình
export default function BottomMenu({ active, onChange }) {
  return (
    <View style={styles.menu} testID="BottomMenu">
      {ITEMS.map(({ key, label, icon }) => {
        const selected = key === active;
        return (
          <Pressable
            key={key}
            onPress={() => onChange(key)}
            accessibilityRole="tab"
            accessibilityLabel={label}
            aria-selected={selected}
            style={styles.item}
          >
            <View style={[styles.icon, selected && styles.iconActive]}>
              <Ionicons name={selected ? icon : `${icon}-outline`} size={22} color={selected ? '#FFFFFF' : '#535C7A'} />
            </View>
            <Text style={[styles.label, selected && styles.labelActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  menu: { flexDirection: 'row', paddingTop: 10, paddingBottom: 8, paddingHorizontal: 8, backgroundColor: '#FFFFFF' },
  item: { flex: 1, alignItems: 'center', gap: 4 },
  icon: { width: 58, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  iconActive: { backgroundColor: '#2447F9' },
  label: { fontSize: 12.5, color: '#535C7A' },
  labelActive: { fontWeight: '700', color: '#131A33' },
});
