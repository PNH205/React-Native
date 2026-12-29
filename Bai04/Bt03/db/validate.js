import { codeExists } from './students';

export const EMPTY = { classId: null, code: '', fullname: '', email: '', phone: '', score: '' };

export const formatScore = (score) => String(Math.round(score * 10) / 10).replace('.', ',');

// Đổi form thành dữ liệu để lưu, nhận cả dấu phẩy và dấu chấm trong điểm
export const toStudent = (form) => ({
  classId: form.classId,
  code: form.code.trim().toUpperCase(),
  fullname: form.fullname.trim().replace(/\s+/g, ' '),
  email: form.email.trim(),
  phone: form.phone.replace(/[\s.]/g, ''),
  score: /^\d{1,2}([.,]\d+)?$/.test(form.score.trim()) ? Number(form.score.trim().replace(',', '.')) : NaN,
});

// Trả về lỗi của từng ô, rỗng nghĩa là hợp lệ. Email và điện thoại không bắt buộc
export const validateStudent = async (student, id = 0) => {
  const errors = {};
  if (!student.code) errors.code = 'Vui lòng nhập mã sinh viên';
  else if (!/^[A-Z0-9]+$/.test(student.code)) errors.code = 'Mã chỉ gồm chữ không dấu và số';
  else if (await codeExists(student.code, id)) errors.code = `Mã ${student.code} đã có, hãy dùng mã khác`;
  if (!student.fullname) errors.fullname = 'Vui lòng nhập họ tên';
  if (!student.classId) errors.classId = 'Vui lòng chọn lớp';
  if (!(student.score >= 0 && student.score <= 10)) errors.score = 'Điểm là số từ 0 đến 10';
  if (student.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) errors.email = 'Email chưa đúng, ví dụ: ten@example.com';
  if (student.phone && !/^0\d{9}$/.test(student.phone)) errors.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0';
  return errors;
};
