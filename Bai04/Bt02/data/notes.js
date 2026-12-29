export const CATEGORIES = [
  { id: 'study', name: 'Học tập', color: '#FFD166' },
  { id: 'work', name: 'Công việc', color: '#8ED1FC' },
  { id: 'family', name: 'Gia đình', color: '#FFADAD' },
  { id: 'other', name: 'Khác', color: '#CDEB8B' },
];

export const categoryOf = (id) => CATEGORIES.find((c) => c.id === id);

const isNote = (n) =>
  Boolean(n) && typeof n.id === 'string' && typeof n.title === 'string' && typeof n.content === 'string' && Boolean(categoryOf(n.category)) && Number.isFinite(n.updatedAt);

// Đổi nội dung tệp thành danh sách ghi chú. Báo lỗi nếu tệp hỏng, bỏ qua từng ghi chú sai
export const parseNotes = (text) => {
  const data = JSON.parse(text);
  if (!Array.isArray(data?.notes)) throw new Error('Tệp không có danh sách ghi chú');
  const seen = new Set();
  const notes = data.notes.filter((n) => isNote(n) && !seen.has(n.id) && seen.add(n.id));
  return { notes, skipped: data.notes.length - notes.length, savedAt: data.savedAt };
};

export const toText = (notes) => JSON.stringify({ savedAt: Date.now(), notes }, null, 2);

// Mã tiếp theo: GC001, GC002, ...
export const nextId = (notes) => {
  const numbers = notes.map((n) => Number(n.id.replace(/\D/g, '')) || 0);
  return `GC${String(Math.max(0, ...numbers) + 1).padStart(3, '0')}`;
};

// Bỏ dấu để gõ "hoc" vẫn tìm ra "học"
const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

export const findNotes = (notes, query, category) => {
  const word = plain(query.trim());
  return notes
    .filter((n) => (!category || n.category === category) && plain(`${n.id} ${n.title} ${n.content}`).includes(word))
    .sort((a, b) => b.updatedAt - a.updatedAt);
};

const pad = (n) => String(n).padStart(2, '0');
export const formatDate = (time) => {
  const d = new Date(time);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
