import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

const LIMIT = 5;

// Theo dõi trạng thái ứng dụng và mạng, giữ lại năm sự kiện gần nhất
export default function useDeviceState() {
  const [appState, setAppState] = useState(AppState.currentState ?? 'active');
  const [network, setNetwork] = useState(null); // null: chưa có thông tin
  const [times, setTimes] = useState({ background: null, foreground: null });
  const [events, setEvents] = useState([]);

  useEffect(() => {
    let wasBackground = false;
    let lastOnline = null;
    let id = 0;

    const log = (type, at) => {
      id += 1;
      const event = { id, type, at };
      setEvents((old) => [event, ...old].slice(0, LIMIT));
    };

    const appSub = AppState.addEventListener('change', (next) => {
      setAppState(next);
      const now = new Date();
      if (next === 'background' && !wasBackground) {
        wasBackground = true;
        setTimes((old) => ({ ...old, background: now }));
        log('background', now);
      }
      // iOS có trạng thái inactive ở giữa, chỉ tính khi thực sự từ background trở lại
      if (next === 'active' && wasBackground) {
        wasBackground = false;
        setTimes((old) => ({ ...old, foreground: now }));
        log('foreground', now);
      }
    });

    const stopNetwork = NetInfo.addEventListener(({ isConnected, type }) => {
      if (isConnected === null) return;
      setNetwork({ online: isConnected, type });
      // Lần đầu chỉ là trạng thái hiện tại, chưa phải thay đổi
      if (lastOnline !== null && lastOnline !== isConnected) log(isConnected ? 'online' : 'offline', new Date());
      lastOnline = isConnected;
    });

    // Hủy cả hai listener khi component bị unmount
    return () => {
      appSub.remove();
      stopNetwork();
    };
  }, []);

  return { appState, network, times, events };
}
