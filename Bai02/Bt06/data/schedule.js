// Dữ liệu mẫu: thay bằng thời khóa biểu của bạn
export const student = 'Phạm Ngọc Hiếu';

export const subjects = {
  rn: { name: 'Lập trình React Native', teacher: 'Thầy Minh', color: '#FFC24B' },
  node: { name: 'Lập trình Node.js', teacher: 'Cô Hạnh', color: '#7FE0A7' },
  db: { name: 'Cơ sở dữ liệu', teacher: 'Thầy Khoa', color: '#8EC5FF' },
  net: { name: 'Mạng máy tính', teacher: 'Thầy Long', color: '#FFA3B5' },
  eng: { name: 'Tiếng Anh chuyên ngành', teacher: 'Cô Vy', color: '#D3B4FF' },
};

// day: 0 là thứ Hai, 6 là Chủ nhật
export const lessons = [
  { id: 1, day: 0, subject: 'rn', room: 'A301', start: '07:30', end: '09:45' },
  { id: 2, day: 0, subject: 'db', room: 'B204', start: '10:00', end: '11:30' },
  { id: 3, day: 1, subject: 'node', room: 'A302', start: '07:30', end: '10:30' },
  { id: 4, day: 2, subject: 'eng', room: 'C105', start: '07:30', end: '09:00' },
  { id: 5, day: 2, subject: 'net', room: 'B201', start: '09:15', end: '11:30' },
  { id: 6, day: 2, subject: 'rn', room: 'A301', start: '13:00', end: '15:15' },
  { id: 7, day: 4, subject: 'node', room: 'A302', start: '07:30', end: '09:45' },
  { id: 8, day: 4, subject: 'db', room: 'B204', start: '13:00', end: '14:30' },
  { id: 9, day: 5, subject: 'net', room: 'B201', start: '08:00', end: '10:15' },
];
