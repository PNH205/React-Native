// Dữ liệu mẫu. Hình được vẽ riêng cho bài, nằm trong thư mục assets của bài này trên GitHub.
const IMAGES = 'https://raw.githubusercontent.com/PNH205/React-Native/main/Bai02/Bt07/assets/';
const picture = (name) => ({ uri: `${IMAGES}${name}.png` });

export const services = [
  { id: 'tam', name: 'Tắm và sấy', minutes: 60, price: 150000, color: '#BFE2FF', image: picture('tam-say'), description: 'Tắm bằng sữa tắm dịu nhẹ, sấy khô và chải lông.', steps: ['Chải gỡ lông rối', 'Tắm hai lần', 'Sấy khô và chải lại'] },
  { id: 'tia', name: 'Cắt tỉa lông', minutes: 90, price: 280000, color: '#D9CCFF', image: picture('cat-tia'), description: 'Tạo kiểu lông theo giống và theo ý bạn.', steps: ['Tư vấn kiểu lông', 'Tắm và sấy', 'Cắt tỉa toàn thân'] },
  { id: 'mong', name: 'Cắt móng', minutes: 20, price: 50000, color: '#FFE39A', image: picture('cat-mong'), description: 'Cắt và dũa móng gọn, tránh phần có mạch máu.', steps: ['Kiểm tra móng', 'Cắt từng móng', 'Dũa nhẵn'] },
  { id: 'kham', name: 'Khám sức khỏe', minutes: 45, price: 200000, color: '#C6F0D8', image: picture('kham-suc-khoe'), description: 'Kiểm tra tổng quát: cân nặng, tai, mắt, da và tim phổi.', steps: ['Hỏi tình trạng', 'Khám tổng quát', 'Tư vấn chăm sóc'] },
  { id: 'rang', name: 'Vệ sinh răng', minutes: 30, price: 120000, color: '#FFD0C2', image: picture('ve-sinh-rang'), description: 'Chải răng, làm sạch mảng bám và khử mùi.', steps: ['Kiểm tra răng nướu', 'Chải răng', 'Khử mùi'] },
  { id: 'dao', name: 'Dắt đi dạo', minutes: 60, price: 80000, color: '#DDEBA8', image: picture('dat-di-dao'), description: 'Một giờ vận động ngoài trời cùng nhân viên.', steps: ['Đón tại nhà', 'Đi dạo ở công viên', 'Đưa về tận cửa'] },
];

export const TIMES = ['08:00', '09:30', '11:00', '13:30', '15:00', '16:30', '18:00', '19:30'];

export const findService = (id) => services.find((service) => service.id === id);
export const formatPrice = (price) => `${String(price).replace(/\B(?=(\d{3})+$)/g, '.')} đ`;
