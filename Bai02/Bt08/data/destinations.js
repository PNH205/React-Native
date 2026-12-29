// Hình được vẽ riêng cho bài, nằm trong thư mục assets của bài này trên GitHub.
// Tên tỉnh, thành theo địa giới từ ngày 1/7/2025.
const IMAGES = 'https://raw.githubusercontent.com/PNH205/React-Native/main/Bai02/Bt08/assets/';
export const picture = (name) => ({ uri: `${IMAGES}${name}.png` });

export const CATEGORIES = ['Tất cả', 'Biển đảo', 'Núi rừng', 'Di sản'];

export const destinations = [
  { id: 'ha-long', name: 'Vịnh Hạ Long', place: 'Quảng Ninh', categories: ['Biển đảo', 'Di sản'], season: 'Tháng 9 đến tháng 11', image: picture('ha-long'), about: 'Gần hai nghìn hòn đảo đá vôi nổi trên mặt nước xanh. UNESCO công nhận vịnh là di sản thiên nhiên thế giới năm 1994.', todo: ['Đi thuyền thăm vịnh', 'Chèo kayak qua hang', 'Ngắm hoàng hôn trên boong tàu'] },
  { id: 'hoi-an', name: 'Phố cổ Hội An', place: 'Đà Nẵng', categories: ['Di sản'], season: 'Tháng 2 đến tháng 7', image: picture('hoi-an'), about: 'Thương cảng cũ bên sông Thu Bồn với nhà tường vàng và đèn lồng. Phố cổ là di sản văn hóa thế giới từ năm 1999.', todo: ['Dạo phố đèn lồng buổi tối', 'Thăm Chùa Cầu', 'Ăn cao lầu'] },
  { id: 'sa-pa', name: 'Sa Pa', place: 'Lào Cai', categories: ['Núi rừng'], season: 'Tháng 9, mùa lúa chín', image: picture('sa-pa'), about: 'Thị trấn trong mây với những thửa ruộng bậc thang. Gần đó là Fansipan, đỉnh núi cao nhất Việt Nam.', todo: ['Đi bộ thăm bản làng', 'Lên đỉnh Fansipan', 'Ngắm ruộng bậc thang'] },
  { id: 'phu-quoc', name: 'Phú Quốc', place: 'An Giang', categories: ['Biển đảo'], season: 'Tháng 11 đến tháng 4', image: picture('phu-quoc'), about: 'Đảo lớn nhất Việt Nam, có bãi cát dài và rừng nguyên sinh. Bờ tây của đảo là nơi đẹp để ngắm mặt trời lặn.', todo: ['Tắm biển ở Bãi Sao', 'Lặn ngắm san hô', 'Thăm nhà thùng nước mắm'] },
  { id: 'da-lat', name: 'Đà Lạt', place: 'Lâm Đồng', categories: ['Núi rừng'], season: 'Tháng 11 đến tháng 3', image: picture('da-lat'), about: 'Thành phố ở độ cao khoảng 1.500 m, mát mẻ quanh năm, nhiều rừng thông, hồ và hoa.', todo: ['Dạo quanh hồ Xuân Hương', 'Thăm vườn hoa', 'Săn mây buổi sáng'] },
  { id: 'hue', name: 'Cố đô Huế', place: 'Huế', categories: ['Di sản'], season: 'Tháng 1 đến tháng 4', image: picture('hue'), about: 'Kinh đô của triều Nguyễn bên sông Hương. Quần thể di tích Cố đô Huế là di sản văn hóa thế giới từ năm 1993.', todo: ['Thăm Đại Nội', 'Đi thuyền trên sông Hương', 'Ăn bún bò Huế'] },
  { id: 'mui-ne', name: 'Mũi Né', place: 'Lâm Đồng', categories: ['Biển đảo'], season: 'Tháng 11 đến tháng 4', image: picture('mui-ne'), about: 'Đồi cát trải dài sát biển, đổi màu theo nắng. Gió mạnh nên nơi đây hợp với lướt ván diều.', todo: ['Ngắm bình minh trên đồi cát', 'Đi dọc Suối Tiên', 'Học lướt ván diều'] },
  { id: 'phong-nha', name: 'Phong Nha - Kẻ Bàng', place: 'Quảng Trị', categories: ['Núi rừng', 'Di sản'], season: 'Tháng 3 đến tháng 8', image: picture('phong-nha'), about: 'Vườn quốc gia có hàng trăm hang động, trong đó có Sơn Đoòng. UNESCO công nhận là di sản thiên nhiên thế giới năm 2003.', todo: ['Đi thuyền vào động Phong Nha', 'Thăm động Thiên Đường', 'Đi bộ trong rừng'] },
];

export const findDestination = (id) => destinations.find((item) => item.id === id);
