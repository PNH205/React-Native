import { getDb } from './database';

// Tên cột không truyền qua dấu ? được nên chỉ chọn trong danh sách cố định này
const ORDER = {
  name: 's.fullname',
  scoreDown: 's.score DESC, s.fullname',
  scoreUp: 's.score, s.fullname',
};

// Bỏ dấu và chữ hoa. LIKE của SQLite chỉ bỏ qua hoa thường với chữ không dấu
const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const givenName = (fullname) => fullname.split(' ').pop();

// SQL lọc theo lớp và sắp xếp, sau đó tìm theo mã hoặc họ tên không cần gõ dấu
export const getStudents = async ({ query = '', classId = null, sort = 'name' } = {}) => {
  const db = await getDb();
  const rows = await db.getAllAsync(
    `SELECT s.*, c.name AS class_name
     FROM students s JOIN classes c ON c.id = s.class_id
     WHERE (? IS NULL OR s.class_id = ?)
     ORDER BY ${ORDER[sort] ?? ORDER.name}`,
    [classId, classId]
  );
  const word = plain(query.trim());
  const found = rows.filter((s) => plain(s.code).includes(word) || plain(s.fullname).includes(word));
  // SQLite xếp theo mã ký tự nên chữ Đ nằm sau Z, vì vậy họ tên được xếp lại theo tiếng Việt
  if (sort === 'name') found.sort((a, b) => givenName(a.fullname).localeCompare(givenName(b.fullname), 'vi') || a.fullname.localeCompare(b.fullname, 'vi'));
  return found;
};

export const codeExists = async (code, exceptId = 0) => {
  const db = await getDb();
  return (await db.getFirstAsync('SELECT id FROM students WHERE code = ? AND id <> ?', [code, exceptId])) !== null;
};

export const addStudent = async ({ classId, code, fullname, email, phone, score }) => {
  const db = await getDb();
  await db.runAsync('INSERT INTO students (class_id, code, fullname, email, phone, score) VALUES (?, ?, ?, ?, ?, ?)', [classId, code, fullname, email, phone, score]);
};

export const updateStudent = async (id, { classId, code, fullname, email, phone, score }) => {
  const db = await getDb();
  await db.runAsync('UPDATE students SET class_id = ?, code = ?, fullname = ?, email = ?, phone = ?, score = ? WHERE id = ?', [classId, code, fullname, email, phone, score, id]);
};

export const deleteStudent = async (id) => {
  const db = await getDb();
  await db.runAsync('DELETE FROM students WHERE id = ?', [id]);
};
