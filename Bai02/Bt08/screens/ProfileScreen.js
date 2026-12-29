import Page from '../components/Page';
import ProfileInfo from '../components/ProfileInfo';
import { useAppState } from '../data/AppState';

export default function ProfileScreen() {
  const { favorites } = useAppState();
  return (
    <Page title="Cá nhân" edges={['top']}>
      <ProfileInfo
        name="Phạm Ngọc Hiếu"
        rows={[
          ['Mã sinh viên', 'CDCNTT18B12'],
          ['Lớp', 'CDCNTT18B'],
          ['GitHub', 'PNH205'],
          ['Đã yêu thích', `${favorites.length} địa điểm`],
        ]}
      />
    </Page>
  );
}
