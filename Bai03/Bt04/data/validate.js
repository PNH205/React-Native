export const EMPTY = { studentId: '', name: '', className: '', email: '', hobby: '' };

export const clean = (form) => Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim()]));

// Trả về lỗi của từng ô, rỗng nghĩa là hợp lệ. Sở thích không bắt buộc
export const validate = ({ studentId, name, className, email }) => {
  const errors = {};
  if (!studentId) errors.studentId = 'Vui lòng nhập mã sinh viên';
  else if (!/^[A-Za-z0-9]+$/.test(studentId)) errors.studentId = 'Mã sinh viên chỉ gồm chữ và số';
  if (!name) errors.name = 'Vui lòng nhập họ tên';
  if (!className) errors.className = 'Vui lòng nhập lớp';
  if (!email) errors.email = 'Vui lòng nhập email';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Email chưa đúng, ví dụ: ten@example.com';
  return errors;
};
