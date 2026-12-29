import { getDb } from './database';

// Danh sách lớp kèm số sinh viên và điểm trung bình, lớp trống vẫn hiện nhờ LEFT JOIN
export const getClasses = async () => {
  const db = await getDb();
  return db.getAllAsync(`
    SELECT c.id, c.name, COUNT(s.id) AS total, AVG(s.score) AS average
    FROM classes c LEFT JOIN students s ON s.class_id = c.id
    GROUP BY c.id
    ORDER BY c.name
  `);
};

export const classNameExists = async (name, exceptId = 0) => {
  const db = await getDb();
  return (await db.getFirstAsync('SELECT id FROM classes WHERE name = ? AND id <> ?', [name, exceptId])) !== null;
};

export const addClass = async (name) => {
  const db = await getDb();
  await db.runAsync('INSERT INTO classes (name) VALUES (?)', [name]);
};

export const updateClass = async (id, name) => {
  const db = await getDb();
  await db.runAsync('UPDATE classes SET name = ? WHERE id = ?', [name, id]);
};

export const deleteClass = async (id) => {
  const db = await getDb();
  await db.runAsync('DELETE FROM classes WHERE id = ?', [id]);
};
