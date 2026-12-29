import { useEffect, useRef } from 'react';
import { BackHandler, Platform } from 'react-native';

// Nút quay lại của Android gọi hàm quay lại của màn hình
export default function useBack(onBack) {
  const latest = useRef(onBack);
  latest.current = onBack;
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      latest.current();
      return true;
    });
    return () => sub.remove();
  }, []);
}
