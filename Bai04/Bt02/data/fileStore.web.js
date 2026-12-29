// expo-file-system không hỗ trợ trình duyệt. Bản web dùng localStorage thay cho tệp để xem thử giao diện
const key = (name) => `NotebookApp/${name}`;

const read = async (name) => localStorage.getItem(key(name));
const write = async (name, text) => localStorage.setItem(key(name), text);
const remove = async (name) => localStorage.removeItem(key(name));

export default { read, write, remove };
