export const decks = [
  {
    id: 'tech', name: 'Công nghệ', color: '#3D5AFE', text: '#FFFFFF', icon: 'hardware-chip',
    cards: [
      ['network', 'mạng lưới', 'The network is down.'],
      ['device', 'thiết bị', 'Charge your device first.'],
      ['screen', 'màn hình', 'Tap the screen twice.'],
      ['password', 'mật khẩu', 'Choose a strong password.'],
      ['software', 'phần mềm', 'Update the software today.'],
      ['keyboard', 'bàn phím', 'This keyboard is quiet.'],
      ['database', 'cơ sở dữ liệu', 'Save it to the database.'],
      ['server', 'máy chủ', 'Restart the server.'],
      ['error', 'lỗi', 'The page shows an error.'],
      ['download', 'tải xuống', 'Download the file here.'],
    ],
  },
  {
    id: 'school', name: 'Trường học', color: '#FF6B4A', text: '#17130A', icon: 'school',
    cards: [
      ['homework', 'bài tập về nhà', 'I finished my homework.'],
      ['library', 'thư viện', 'The library opens at eight.'],
      ['lecturer', 'giảng viên', 'Our lecturer is friendly.'],
      ['semester', 'học kỳ', 'The semester starts in September.'],
      ['exam', 'kỳ thi', 'She passed the exam.'],
      ['schedule', 'thời khóa biểu', 'Check your schedule.'],
      ['classmate', 'bạn cùng lớp', 'He is my classmate.'],
      ['scholarship', 'học bổng', 'She won a scholarship.'],
    ],
  },
  {
    id: 'travel', name: 'Du lịch', color: '#0E8F6E', text: '#FFFFFF', icon: 'airplane',
    cards: [
      ['luggage', 'hành lý', 'My luggage is heavy.'],
      ['ticket', 'vé', 'I bought a train ticket.'],
      ['passport', 'hộ chiếu', 'Show your passport, please.'],
      ['airport', 'sân bay', 'The airport is far away.'],
      ['map', 'bản đồ', 'Look at the map.'],
      ['beach', 'bãi biển', 'We walked on the beach.'],
    ],
  },
].map((deck) => ({ ...deck, cards: deck.cards.map(([word, meaning, example]) => ({ word, meaning, example })) }));
