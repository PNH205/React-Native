import { useEffect, useState } from 'react';
import files from '../data/fileStore';
import { parseNotes, toText } from '../data/notes';

const FILE = 'notes.json';
const BACKUP = 'notes-backup.json';
const BROKEN = 'notes-loi.json';

// Đọc tệp. status: ok, missing (chưa có tệp) hoặc broken (dữ liệu không hợp lệ)
const readNotes = async (name) => {
  const text = await files.read(name);
  if (text === null) return { status: 'missing', notes: [] };
  try {
    return { status: 'ok', ...parseNotes(text) };
  } catch {
    return { status: 'broken', notes: [], text };
  }
};

export default function useNotebook() {
  const [notes, setNotes] = useState(null); // null: đang đọc tệp
  const [backup, setBackup] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const start = async () => {
      setBackup(await readNotes(BACKUP));
      const result = await readNotes(FILE);
      if (result.status === 'broken') {
        await files.write(BROKEN, result.text); // giữ lại bản hỏng trước khi ghi đè
        setNotice('Tệp notes.json bị hỏng nên không đọc được. Bản hỏng được giữ trong notes-loi.json. Nếu đã sao lưu, bấm biểu tượng hộp để khôi phục.');
      } else if (result.skipped > 0) {
        await files.write(BROKEN, await files.read(FILE));
        setNotice(`Đã bỏ qua ${result.skipped} ghi chú không hợp lệ. Bản gốc được giữ trong notes-loi.json.`);
      }
      setNotes(result.notes);
    };
    start().catch(() => {
      setNotice('Không đọc được bộ nhớ thiết bị.');
      setNotes([]);
    });
  }, []);

  // Ghi xuống tệp trước, thành công mới đổi giao diện
  const saveNotes = async (next) => {
    try {
      await files.write(FILE, toText(next));
      setNotes(next);
      setNotice('');
      return true;
    } catch {
      setNotice('Chưa ghi được tệp. Thay đổi vừa rồi chưa được lưu.');
      return false;
    }
  };

  const makeBackup = async () => {
    try {
      await files.write(BACKUP, toText(notes));
      setBackup(await readNotes(BACKUP));
      setNotice(`Đã sao lưu ${notes.length} ghi chú.`);
    } catch {
      setNotice('Chưa sao lưu được.');
    }
  };

  const restore = async () => {
    const result = await readNotes(BACKUP).catch(() => ({ status: 'broken' }));
    if (result.status !== 'ok') setNotice(result.status === 'missing' ? 'Chưa có bản sao lưu.' : 'Bản sao lưu bị hỏng, dữ liệu hiện tại được giữ nguyên.');
    else if (await saveNotes(result.notes)) setNotice(`Đã khôi phục ${result.notes.length} ghi chú.`);
  };

  const clear = async () => {
    try {
      await files.remove(FILE);
      setNotes([]);
      setNotice('Đã xóa toàn bộ ghi chú.');
    } catch {
      setNotice('Chưa xóa được dữ liệu.');
    }
  };

  return { notes, backup, notice, setNotice, saveNotes, makeBackup, restore, clear };
}
