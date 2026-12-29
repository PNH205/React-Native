import { useRef } from 'react';
import { Animated, PanResponder, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colorOf } from '../data/notes';

const LIMIT = 100; // kéo quá khoảng này mới tính là vuốt
const web = Platform.OS === 'web';

// Một ghi chú: vuốt trái để xóa, vuốt phải để đánh dấu quan trọng, nhấn để sửa
export default function NoteRow({ note, onOpen, onDelete, onToggle }) {
  const x = useRef(new Animated.Value(0)).current;
  // PanResponder chỉ tạo một lần nên cần ref để luôn gọi đúng hàm mới nhất
  const actions = useRef({});
  actions.current = { onDelete, onToggle };

  const swiping = useRef(false);

  const pan = useRef(null);
  if (!pan.current) {
    const back = () => {
      Animated.spring(x, { toValue: 0, friction: 7, useNativeDriver: !web }).start();
      // Trình duyệt vẫn gửi sự kiện nhấn ngay sau khi vuốt, đợi qua sự kiện đó
      setTimeout(() => {
        swiping.current = false;
      }, 50);
    };
    pan.current = PanResponder.create({
      // Chỉ nhận khi kéo ngang rõ ràng, để danh sách vẫn cuộn dọc được
      onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy) * 2,
      onPanResponderGrant: () => {
        swiping.current = true;
      },
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, g) => x.setValue(Math.max(-150, Math.min(150, g.dx))),
      onPanResponderRelease: (_, g) => {
        back();
        if (g.dx < -LIMIT) actions.current.onDelete();
        else if (g.dx > LIMIT) actions.current.onToggle();
      },
      onPanResponderTerminate: back,
    });
  }

  return (
    <View testID="NoteRow" style={styles.row}>
      <Animated.View style={[styles.behind, styles.star, { opacity: x.interpolate({ inputRange: [0, 1], outputRange: [0, 1], extrapolate: 'clamp' }) }]}>
        <Ionicons name="star" size={28} color="#FFFFFF" />
        <Text style={styles.behindText}>{note.important ? 'Bỏ đánh dấu' : 'Quan trọng'}</Text>
      </Animated.View>
      <Animated.View style={[styles.behind, styles.trash, { opacity: x.interpolate({ inputRange: [-1, 0], outputRange: [1, 0], extrapolate: 'clamp' }) }]}>
        <Ionicons name="trash" size={28} color="#FFFFFF" />
        <Text style={styles.behindText}>Xóa</Text>
      </Animated.View>
      <Animated.View {...pan.current.panHandlers} style={[web && styles.web, { transform: [{ translateX: x }] }]}>
        <Pressable
          onPress={() => !swiping.current && onOpen()}
          accessibilityRole="button"
          accessibilityLabel={`Mở ghi chú ${note.title || note.content}`}
          accessibilityActions={[{ name: 'delete', label: 'Xóa' }, { name: 'star', label: 'Đánh dấu quan trọng' }]}
          onAccessibilityAction={({ nativeEvent }) => (nativeEvent.actionName === 'delete' ? onDelete() : onToggle())}
          style={[styles.note, { backgroundColor: colorOf(note.category) }]}
        >
          <View style={styles.texts}>
            {note.title !== '' && <Text style={styles.title} numberOfLines={2}>{note.title}</Text>}
            {note.content !== '' && <Text style={styles.content} numberOfLines={2}>{note.content}</Text>}
          </View>
          {note.important && <Ionicons name="star" size={26} color="#1A1A1A" />}
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { overflow: 'hidden', backgroundColor: '#FFFFFF' },
  behind: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, justifyContent: 'center', gap: 4, paddingHorizontal: 14 },
  star: { alignItems: 'flex-start', backgroundColor: '#1A1A1A' },
  trash: { alignItems: 'flex-end', backgroundColor: '#C62828' },
  behindText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
  web: { touchAction: 'pan-y', userSelect: 'none' },
  note: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 104, paddingHorizontal: 22, paddingVertical: 18 },
  texts: { flex: 1 },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#1A1A1A' },
  content: { marginTop: 4, fontSize: 16, lineHeight: 23, color: '#1A1A1A' },
});
