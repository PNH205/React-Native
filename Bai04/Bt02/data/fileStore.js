// Expo Snack SDK 58 chỉ nạp được thư viện qua đường dẫn /legacy
import { deleteAsync, documentDirectory, getInfoAsync, readAsStringAsync, writeAsStringAsync } from 'expo-file-system/legacy';

// Các tệp nằm trong thư mục Documents của ứng dụng
const path = (name) => documentDirectory + name;

// Trả về null nếu tệp chưa tồn tại
const read = async (name) => {
  const { exists } = await getInfoAsync(path(name));
  return exists ? readAsStringAsync(path(name)) : null;
};

const write = (name, text) => writeAsStringAsync(path(name), text);
const remove = (name) => deleteAsync(path(name), { idempotent: true });

export default { read, write, remove };
