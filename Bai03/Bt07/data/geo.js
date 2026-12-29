const rad = (deg) => (deg * Math.PI) / 180;

// Khoảng cách giữa hai tọa độ theo công thức haversine, tính bằng mét
export const distance = (a, b) => {
  const dLat = rad(b.latitude - a.latitude);
  const dLng = rad(b.longitude - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
};

const MAX_ERROR = 100; // bỏ tọa độ sai số lớn hơn 100 m
const MIN_STEP = 3; // bỏ dao động nhỏ khi đứng yên

// Thêm một tọa độ vào hành trình và cộng dồn quãng đường
export const addPoint = (trip, point) => {
  if (point.accuracy > MAX_ERROR) return trip;
  const last = trip.points[trip.points.length - 1];
  if (!last) return { ...trip, points: [point] };
  const step = distance(last, point);
  if (step < MIN_STEP) return trip;
  return { ...trip, points: [...trip.points, point], meters: trip.meters + step };
};
