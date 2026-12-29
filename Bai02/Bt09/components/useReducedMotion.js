import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

// true khi người dùng bật giảm chuyển động trên máy
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => sub.remove();
  }, []);
  return reduced;
}
