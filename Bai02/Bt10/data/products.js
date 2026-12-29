// Dữ liệu mẫu. Hình được vẽ riêng cho bài, nằm trong thư mục assets của bài này trên GitHub.
const IMAGES = 'https://raw.githubusercontent.com/PNH205/React-Native/main/Bai02/Bt10/assets/';
const picture = (name) => ({ uri: `${IMAGES}${name}.png` });

export const products = [
  { id: 'luoi-ho', name: 'Cây lưỡi hổ', price: 120000, light: 'Ánh sáng nhẹ', water: '2 tuần một lần', color: '#DCEFC4', image: picture('luoi-ho'), description: 'Dễ sống, chịu được thiếu nước. Hợp với người mới trồng cây.' },
  { id: 'trau-ba', name: 'Cây trầu bà', price: 95000, light: 'Ánh sáng tán xạ', water: '1 tuần một lần', color: '#FFDCCB', image: picture('trau-ba'), description: 'Lá xanh bóng hình tim, có thể để bàn hoặc treo cao.' },
  { id: 'sen-da', name: 'Sen đá', price: 45000, light: 'Nhiều nắng', water: '2 tuần một lần', color: '#D3E0F5', image: picture('sen-da'), description: 'Nhỏ gọn, xếp lá như bông hoa. Tránh để đọng nước ở lá.' },
  { id: 'xuong-rong', name: 'Xương rồng', price: 60000, light: 'Nhiều nắng', water: '3 tuần một lần', color: '#FFE9B5', image: picture('xuong-rong'), description: 'Đặt cạnh cửa sổ nhiều nắng, thỉnh thoảng cây ra hoa hồng.' },
  { id: 'kim-tien', name: 'Cây kim tiền', price: 180000, light: 'Ánh sáng nhẹ', water: '2 tuần một lần', color: '#E0DDF0', image: picture('kim-tien'), description: 'Thân mọng, lá dày, hợp với phòng làm việc ít nắng.' },
  { id: 'lan-y', name: 'Cây lan ý', price: 135000, light: 'Ánh sáng tán xạ', water: '2 lần một tuần', color: '#CFE9F0', image: picture('lan-y'), description: 'Hoa trắng thanh nhã. Lá rũ xuống là lúc cây cần nước.' },
  { id: 'bang-singapore', name: 'Bàng Singapore', price: 250000, light: 'Nhiều ánh sáng', water: '1 tuần một lần', color: '#F9D3DC', image: picture('bang-singapore'), description: 'Lá to bản, dáng cao, làm điểm nhấn cho phòng khách.' },
  { id: 'duong-xi', name: 'Dương xỉ', price: 85000, light: 'Nơi râm mát', water: '3 lần một tuần', color: '#E9F0B8', image: picture('duong-xi'), description: 'Tán lá mềm xòe rộng, thích nơi ẩm như phòng tắm có cửa sổ.' },
];

export const findProduct = (id) => products.find((product) => product.id === id);
export const formatPrice = (price) => `${String(price).replace(/\B(?=(\d{3})+$)/g, '.')} đ`;
