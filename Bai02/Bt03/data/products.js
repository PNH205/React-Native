// Dữ liệu mẫu. Hình minh họa được vẽ riêng cho bài này
export const CATEGORIES = ['Tất cả', 'Cà phê', 'Trà', 'Đá xay'];

export const products = [
  { id: '1', name: 'Cà phê sữa đá', category: 'Cà phê', price: 29000, description: 'Cà phê phin đậm vị pha cùng sữa đặc.', color: '#F1D5BE', image: require('../assets/ca-phe-sua-da.png') },
  { id: '2', name: 'Trà đào cam sả', category: 'Trà', price: 42000, description: 'Trà đen, đào miếng, cam vàng và sả tươi.', color: '#FFD7A8', image: require('../assets/tra-dao-cam-sa.png') },
  { id: '3', name: 'Matcha đá xay', category: 'Đá xay', price: 52000, description: 'Bột matcha xay cùng sữa tươi, phủ kem béo.', color: '#D3E8B7', image: require('../assets/matcha-da-xay.png') },
  { id: '4', name: 'Bạc xỉu', category: 'Cà phê', price: 32000, description: 'Nhiều sữa, ít cà phê, vị ngọt dịu dễ uống.', color: '#F6E3CF', image: require('../assets/bac-xiu.png') },
  { id: '5', name: 'Trà vải hoa hồng', category: 'Trà', price: 45000, description: 'Trà hoa hồng thơm nhẹ với trái vải mọng nước.', color: '#FFD0DA', image: require('../assets/tra-vai-hoa-hong.png') },
  { id: '6', name: 'Việt quất đá xay', category: 'Đá xay', price: 55000, description: 'Việt quất chua ngọt xay mịn với sữa chua.', color: '#D9D3F7', image: require('../assets/viet-quat-da-xay.png') },
  { id: '7', name: 'Cà phê đen đá', category: 'Cà phê', price: 25000, description: 'Cà phê robusta nguyên chất, hậu vị ngọt.', color: '#DCCFC6', image: require('../assets/ca-phe-den-da.png') },
  { id: '8', name: 'Trà chanh bạc hà', category: 'Trà', price: 30000, description: 'Chanh tươi và lá bạc hà, mát lạnh.', color: '#E6EFA3', image: require('../assets/tra-chanh-bac-ha.png') },
];

// 29000 thành "29.000 đ"
export const formatPrice = (price) => `${String(price).replace(/\B(?=(\d{3})+$)/g, '.')} đ`;
