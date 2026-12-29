const pad = (n) => String(n).padStart(2, '0');

export const clock = (date) => (date ? `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}` : 'Chưa có');
