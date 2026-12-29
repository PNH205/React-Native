// Dữ liệu mẫu. Hình được vẽ riêng cho bài, nằm trong thư mục assets của bài này trên GitHub.
// Dùng địa chỉ mạng để hình hiện được cả trên Expo Snack.
const IMAGES = 'https://raw.githubusercontent.com/PNH205/React-Native/main/Bai02/Bt03/assets/';
const picture = (name) => ({ uri: `${IMAGES}${name}.png` });

export const CATEGORIES = ['Tất cả', 'Cà phê', 'Trà', 'Đá xay'];

export const products = [
  { id: '1', name: 'Cà phê sữa đá', category: 'Cà phê', price: 29000, description: 'Cà phê phin đậm vị pha cùng sữa đặc.', color: '#F1D5BE', image: picture('ca-phe-sua-da') },
  { id: '2', name: 'Trà đào cam sả', category: 'Trà', price: 42000, description: 'Trà đen, đào miếng, cam vàng và sả tươi.', color: '#FFD7A8', image: picture('tra-dao-cam-sa') },
  { id: '3', name: 'Matcha đá xay', category: 'Đá xay', price: 52000, description: 'Bột matcha xay cùng sữa tươi, phủ kem béo.', color: '#D3E8B7', image: picture('matcha-da-xay') },
  { id: '4', name: 'Bạc xỉu', category: 'Cà phê', price: 32000, description: 'Nhiều sữa, ít cà phê, vị ngọt dịu dễ uống.', color: '#F6E3CF', image: picture('bac-xiu') },
  { id: '5', name: 'Trà vải hoa hồng', category: 'Trà', price: 45000, description: 'Trà hoa hồng thơm nhẹ với trái vải mọng nước.', color: '#FFD0DA', image: picture('tra-vai-hoa-hong') },
  { id: '6', name: 'Việt quất đá xay', category: 'Đá xay', price: 55000, description: 'Việt quất chua ngọt xay mịn với sữa chua.', color: '#D9D3F7', image: picture('viet-quat-da-xay') },
  { id: '7', name: 'Cà phê đen đá', category: 'Cà phê', price: 25000, description: 'Cà phê robusta nguyên chất, hậu vị ngọt.', color: '#DCCFC6', image: picture('ca-phe-den-da') },
  { id: '8', name: 'Trà chanh bạc hà', category: 'Trà', price: 30000, description: 'Chanh tươi và lá bạc hà, mát lạnh.', color: '#E6EFA3', image: picture('tra-chanh-bac-ha') },
];

// 29000 thành "29.000 đ"
export const formatPrice = (price) => `${String(price).replace(/\B(?=(\d{3})+$)/g, '.')} đ`;
