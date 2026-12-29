const DAYS = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const pad = (n) => String(n).padStart(2, '0');

// Bảy ngày tới, tính từ ngày mai. Ngày lưu dạng chuỗi để truyền được qua params
export const nextDays = () => {
  const now = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i + 1);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });
};

export const describe = (key) => {
  const [year, month, day] = key.split('-').map(Number);
  const weekday = DAYS[new Date(year, month - 1, day).getDay()];
  return { weekday, day, month, full: `${weekday}, ${pad(day)}/${pad(month)}/${year}` };
};

// Giả lập giờ đã có người đặt: mỗi ngày kín hai khung giờ khác nhau
export const isTaken = (key, index) => (Number(key.slice(-2)) + index) % 4 === 0;
