import * as SQLite from 'expo-sqlite';

// Một lớp có nhiều sinh viên. RESTRICT không cho xóa lớp còn sinh viên
const SCHEMA = `
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE
  );
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE RESTRICT,
    code TEXT NOT NULL UNIQUE COLLATE NOCASE,
    fullname TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    score REAL NOT NULL CHECK (score BETWEEN 0 AND 10)
  );
  CREATE INDEX IF NOT EXISTS idx_students_class ON students(class_id);
`;

let opening = null;

// Mở cơ sở dữ liệu một lần và tạo bảng nếu chưa có
export const getDb = () => {
  opening ??= (async () => {
    const db = await SQLite.openDatabaseAsync('students.db');
    await db.execAsync(SCHEMA);
    return db;
  })();
  // Mở lỗi thì lần sau được thử lại
  opening.catch(() => {
    opening = null;
  });
  return opening;
};
