import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage chỉ lưu chuỗi nên dữ liệu được đổi sang JSON
export const load = async (key, fallback) => {
  try {
    const text = await AsyncStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    return fallback;
  }
};

export const save = (key, value) => AsyncStorage.setItem(key, JSON.stringify(value));
export const remove = (key) => AsyncStorage.removeItem(key);
