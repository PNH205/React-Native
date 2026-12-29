export const CATEGORIES = [
  { id: 'study', name: 'Học tập', color: '#FFD84D' },
  { id: 'work', name: 'Công việc', color: '#8FCBFF' },
  { id: 'personal', name: 'Cá nhân', color: '#FFB0C4' },
  { id: 'idea', name: 'Ý tưởng', color: '#A8ECB4' },
];

export const colorOf = (id) => CATEGORIES.find((c) => c.id === id).color;

// Bỏ dấu để gõ "hoc" vẫn tìm ra "học"
const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

// Lọc theo loại và từ khóa, ghi chú quan trọng lên đầu rồi tới ghi chú mới sửa
export const visibleNotes = (notes, { query, category }) => {
  const word = plain(query.trim());
  return notes
    .filter((n) => (category === 'all' || n.category === category) && plain(`${n.title} ${n.content}`).includes(word))
    .sort((a, b) => Number(b.important) - Number(a.important) || b.updatedAt - a.updatedAt);
};

export const emptyNote = () => ({ id: null, title: '', content: '', category: 'study' });
