import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import * as Location from 'expo-location';

// Xin quyền và theo dõi vị trí khi ứng dụng đang mở
export default function useLocation(onPoint) {
  const [permission, setPermission] = useState('checking'); // checking, granted hoặc denied
  const [position, setPosition] = useState(null);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(AppState.currentState !== 'background');

  const callback = useRef(onPoint);
  callback.current = onPoint;

  const ask = useCallback(async () => {
    setPermission('checking');
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermission(status === 'granted' ? 'granted' : 'denied');
    } catch {
      setPermission('denied');
    }
  }, []);

  useEffect(() => {
    ask();
  }, [ask]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', async (state) => {
      setVisible(state !== 'background');
      if (state !== 'active') return;
      // Người dùng có thể vừa cấp quyền trong phần Cài đặt
      try {
        const { status } = await Location.getForegroundPermissionsAsync();
        if (status === 'granted') setPermission('granted');
      } catch {
        // Giữ nguyên trạng thái cũ
      }
    });
    return () => sub.remove();
  }, []);

  // Dừng theo dõi khi xuống nền, theo dõi tiếp khi quay lại
  useEffect(() => {
    if (permission !== 'granted' || !visible) return;
    let sub = null;
    let stopped = false;
    Location.watchPositionAsync({ accuracy: Location.Accuracy.High, timeInterval: 2000, distanceInterval: 3 }, ({ coords, timestamp }) => {
      if (stopped) return;
      const point = { latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy ?? 0, time: timestamp };
      setError('');
      setPosition(point);
      callback.current(point);
    })
      .then((result) => {
        if (stopped) result.remove();
        else sub = result;
      })
      .catch(() => setError('Chưa lấy được vị trí. Hãy bật định vị trên thiết bị.'));
    return () => {
      stopped = true;
      sub?.remove();
    };
  }, [permission, visible]);

  return { permission, position, error, ask };
}
