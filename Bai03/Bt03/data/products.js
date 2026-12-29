// Dữ liệu mẫu. Hình được vẽ riêng cho bài, nằm trong thư mục assets của bài này trên GitHub.
const IMAGES = 'https://raw.githubusercontent.com/PNH205/React-Native/main/Bai03/Bt03/assets/';
const picture = (name) => ({ uri: `${IMAGES}${name}.png` });

export const products = [
  { id: '1', name: 'Dưa hấu', unit: '1 kg', price: '18.000 đ', color: '#C8F0D0', image: picture('dua-hau') },
  { id: '2', name: 'Cam sành', unit: '1 kg', price: '45.000 đ', color: '#FFE0B0', image: picture('cam') },
  { id: '3', name: 'Chuối', unit: '1 nải', price: '30.000 đ', color: '#FFF1A8', image: picture('chuoi') },
  { id: '4', name: 'Nho tím', unit: '500 g', price: '75.000 đ', color: '#E3D2F7', image: picture('nho') },
  { id: '5', name: 'Dâu tây', unit: '500 g', price: '95.000 đ', color: '#FFCDD6', image: picture('dau') },
  { id: '6', name: 'Bơ sáp', unit: '1 kg', price: '60.000 đ', color: '#E2EFB4', image: picture('bo') },
];
