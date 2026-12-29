import { createContext, useContext, useState } from 'react';

const Context = createContext(null);
export const useAppState = () => useContext(Context);

// Địa điểm yêu thích và cài đặt, dùng chung cho mọi màn hình
export function AppStateProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [showSeason, setShowSeason] = useState(true);
  const toggle = (id) => setFavorites((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));

  return (
    <Context.Provider value={{ favorites, toggle, clear: () => setFavorites([]), showSeason, setShowSeason }}>
      {children}
    </Context.Provider>
  );
}
