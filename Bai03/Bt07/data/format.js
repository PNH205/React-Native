const pad = (n) => String(n).padStart(2, '0');

export const formatClock = (time) => {
  const d = new Date(time);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

export const formatDate = (time) => {
  const d = new Date(time);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

export const formatDuration = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
};

export const formatDistance = (meters) => (meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(2).replace('.', ',')} km`);

export const formatCoordinate = ({ latitude, longitude }) => `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;

// Nội dung sao chép để chia sẻ
export const shareText = (trip) =>
  [
    `Hành trình ngày ${formatDate(trip.startedAt)}`,
    `Quãng đường: ${formatDistance(trip.meters)}`,
    `Thời gian: ${formatDuration(trip.endedAt - trip.startedAt)}`,
    trip.points.length > 0 && `Điểm đầu: ${formatCoordinate(trip.points[0])}`,
    trip.points.length > 1 && `Điểm cuối: ${formatCoordinate(trip.points[trip.points.length - 1])}`,
  ]
    .filter(Boolean)
    .join('\n');
