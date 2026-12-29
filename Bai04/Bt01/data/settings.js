export const DEFAULTS = {
  name: '',
  email: '',
  language: 'vi', // vi hoặc en
  fontSize: 'medium', // small, medium hoặc large
  dark: false,
  notifications: true,
};

export const SCALES = { small: 0.88, medium: 1, large: 1.2 };

export const LIGHT = { page: '#DCE6FF', surface: '#FFFFFF', text: '#101B3D', soft: '#4A5678', accent: '#2443D8', onAccent: '#FFFFFF', track: '#8C97B8', error: '#B3261E' };
export const DARK = { page: '#0D1330', surface: '#1D2753', text: '#F0F3FF', soft: '#B4BEE6', accent: '#A9BAFF', onAccent: '#0D1330', track: '#5C6AA8', error: '#FFB4AB' };

// Dữ liệu đọc lên có thể thiếu hoặc sai, chỗ nào sai thì dùng giá trị mặc định
export const clean = (saved) => {
  const s = { ...DEFAULTS, ...saved };
  return {
    name: String(s.name ?? ''),
    email: String(s.email ?? ''),
    language: s.language === 'en' ? 'en' : 'vi',
    fontSize: s.fontSize in SCALES ? s.fontSize : DEFAULTS.fontSize,
    dark: s.dark === true,
    notifications: s.notifications !== false,
  };
};

export const validEmail = (email) => email.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
