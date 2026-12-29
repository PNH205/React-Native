import { Platform } from 'react-native';
import { File, Paths } from 'expo-file-system';

const open = (name) => new File(Paths.document, name);

// Trên điện thoại: tệp nằm trong thư mục Documents của ứng dụng
const device = {
  read: async (name) => {
    const file = open(name);
    return file.exists ? file.text() : null;
  },
  write: async (name, text) => {
    const file = open(name);
    if (!file.exists) file.create();
    file.write(text);
  },
  remove: async (name) => {
    const file = open(name);
    if (file.exists) file.delete();
  },
};

// expo-file-system không hỗ trợ trình duyệt, bản web dùng localStorage thay cho tệp để xem thử
const key = (name) => `NotebookApp/${name}`;
const browser = {
  read: async (name) => localStorage.getItem(key(name)),
  write: async (name, text) => localStorage.setItem(key(name), text),
  remove: async (name) => localStorage.removeItem(key(name)),
};

export default Platform.OS === 'web' ? browser : device;
