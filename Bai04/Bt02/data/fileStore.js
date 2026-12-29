import { File, Paths } from 'expo-file-system';

// Các tệp nằm trong thư mục Documents của ứng dụng
const open = (name) => new File(Paths.document, name);

// Trả về null nếu tệp chưa tồn tại
const read = async (name) => {
  const file = open(name);
  return file.exists ? file.text() : null;
};

const write = async (name, text) => {
  const file = open(name);
  if (!file.exists) file.create();
  file.write(text);
};

const remove = async (name) => {
  const file = open(name);
  if (file.exists) file.delete();
};

export default { read, write, remove };
