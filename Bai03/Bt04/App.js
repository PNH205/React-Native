// Bài 03 - Bt04: ProfileApp, hồ sơ cá nhân lưu bằng AsyncStorage
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppDialog, { showDialog } from './components/AppDialog';
import ProfileCard from './components/ProfileCard';
import ProfileForm from './components/ProfileForm';
import { load, remove, save } from './data/storage';

const KEY = 'profile';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);

  // Mở ứng dụng là đọc lại hồ sơ đã lưu
  useEffect(() => {
    load(KEY, null).then((saved) => {
      setProfile(saved);
      setLoading(false);
    });
  }, []);

  const saveProfile = async (data) => {
    try {
      await save(KEY, data);
      setProfile(data);
      setEditing(false);
      showDialog('Đã lưu', 'Hồ sơ được lưu trên thiết bị này.');
    } catch {
      showDialog('Chưa lưu được', 'Bộ nhớ thiết bị gặp lỗi. Vui lòng thử lại.');
    }
  };

  const deleteProfile = async () => {
    try {
      await remove(KEY);
      setProfile(null);
    } catch {
      showDialog('Chưa xóa được', 'Bộ nhớ thiết bị gặp lỗi. Vui lòng thử lại.');
    }
  };

  const askDelete = () =>
    showDialog('Xóa hồ sơ?', 'Thông tin đã xóa không thể khôi phục.', [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: deleteProfile },
    ]);

  let content = <ProfileForm profile={profile} onSave={saveProfile} onCancel={profile ? () => setEditing(false) : undefined} />;
  if (loading) content = <ActivityIndicator size="large" color="#8A1538" accessibilityLabel="Đang đọc hồ sơ" />;
  else if (profile && !editing) content = <ProfileCard profile={profile} onEdit={() => setEditing(true)} onDelete={askDelete} />;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
          {content}
        </ScrollView>
        <AppDialog />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFDDE4' },
  scroll: { width: '100%', maxWidth: 520 },
  content: { padding: 20, paddingBottom: 40 },
});
