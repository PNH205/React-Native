export const SHORT = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
export const LONG = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];

// getDay() tính Chủ nhật là 0, ở đây thứ Hai là 0
export const todayIndex = () => (new Date().getDay() + 6) % 7;

// Bảy ngày của tuần hiện tại, bắt đầu từ thứ Hai
export const currentWeek = () => {
  const now = new Date();
  return SHORT.map((_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - todayIndex() + i));
};

export const minutes = (time) => {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
};
