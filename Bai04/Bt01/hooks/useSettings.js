import { useEffect, useRef, useState } from 'react';
import { DEFAULTS, clean } from '../data/settings';
import { load, remove, save } from '../data/storage';

const KEY = 'settings';

// Đọc cấu hình khi mở ứng dụng và lưu lại sau mỗi thay đổi
export default function useSettings() {
  const [settings, setSettings] = useState(null); // null: đang đọc
  const [failed, setFailed] = useState(false);
  const latest = useRef(DEFAULTS);

  const show = (next) => {
    latest.current = next;
    setSettings(next);
  };

  useEffect(() => {
    load(KEY, DEFAULTS).then((saved) => show(clean(saved)));
  }, []);

  const run = (task) => task.then(() => setFailed(false)).catch(() => setFailed(true));

  const update = (part) => {
    const next = { ...latest.current, ...part };
    show(next);
    run(save(KEY, next)); // lưu toàn bộ cấu hình
  };

  const reset = () => {
    show(DEFAULTS);
    run(remove(KEY));
  };

  return { settings, failed, update, reset };
}
