import { getDb } from './database';

// Dữ liệu mẫu, không phải sinh viên thật: 3 lớp và 20 sinh viên
const SAMPLE = {
  'Lập trình di động': [
    ['Nguyễn Văn An', 8.5], ['Trần Thị Bình', 7], ['Lê Minh Châu', 9.2], ['Phạm Quốc Dũng', 5.5],
    ['Đặng Thu Hà', 8], ['Võ Thanh Hùng', 6.4], ['Bùi Ngọc Lan', 9.6],
  ],
  'Cơ sở dữ liệu': [
    ['Hoàng Gia Bảo', 7.8], ['Đỗ Mỹ Duyên', 8.8], ['Ngô Đức Huy', 4.5], ['Dương Khánh Linh', 9],
    ['Lý Hoài Nam', 6], ['Phan Bảo Ngọc', 7.2], ['Trương Tấn Phát', 5],
  ],
  'Thiết kế web': [
    ['Huỳnh Kim Anh', 8.2], ['Vũ Hải Đăng', 6.8], ['Mai Phương Thảo', 9.4], ['Đinh Công Tiến', 3.8],
    ['Tạ Bích Trâm', 7.5], ['Cao Xuân Vinh', 8.6],
  ],
};

// Chạy trong transaction: có lỗi thì không dòng nào được thêm
export const addSampleData = async () => {
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    let number = 1;
    for (const [className, students] of Object.entries(SAMPLE)) {
      const { lastInsertRowId } = await db.runAsync('INSERT INTO classes (name) VALUES (?)', [className]);
      for (const [fullname, score] of students) {
        const code = `SV${String(number).padStart(3, '0')}`;
        await db.runAsync('INSERT INTO students (class_id, code, fullname, email, phone, score) VALUES (?, ?, ?, ?, ?, ?)', [
          lastInsertRowId,
          code,
          fullname,
          `${code.toLowerCase()}@example.com`,
          `0900000${String(number).padStart(3, '0')}`,
          score,
        ]);
        number += 1;
      }
    }
  });
};
