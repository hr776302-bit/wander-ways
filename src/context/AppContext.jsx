import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
const AppContext = createContext(null);
export function AppProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('ww_user') || 'null'));
  const [trips, setTrips] = useState(() => JSON.parse(localStorage.getItem('ww_trips') || '[]'));
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('ww_saved') || '[]'));
  useEffect(() => localStorage.setItem('ww_trips', JSON.stringify(trips)), [trips]);
  useEffect(() => localStorage.setItem('ww_saved', JSON.stringify(saved)), [saved]);
  const login = useCallback((name,email) => { const next={name,email}; setUser(next); localStorage.setItem('ww_user',JSON.stringify(next)); },[]);
  const logout = useCallback(() => { setUser(null); localStorage.removeItem('ww_user'); },[]);
  const addTrip = useCallback((trip) => setTrips(old => [{...trip,id:Date.now(),createdAt:new Date().toISOString()},...old]),[]);
  const updateTrip = useCallback((id,changes) => setTrips(old=>old.map(t=>t.id===id?{...t,...changes}:t)),[]);
  const deleteTrip = useCallback((id) => setTrips(old=>old.filter(t=>t.id!==id)),[]);
  const toggleSaved = useCallback((id) => setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]),[]);
  const value=useMemo(()=>({user,trips,saved,login,logout,addTrip,updateTrip,deleteTrip,toggleSaved}),[user,trips,saved,login,logout,addTrip,updateTrip,deleteTrip,toggleSaved]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export const useApp = () => useContext(AppContext);
