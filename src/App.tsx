import { useState, useEffect } from 'react';
import castleVideo from './assets/castle.mp4';
import raceBg from './assets/race-bg.jpg';
import humanImg from './assets/human.png';
import dwarfImg from './assets/dwarf.png';
import barbarianImg from './assets/barbarian.png';
import orcImg from './assets/orc.png';

const API_URL = 'https://kingdoms-world-server.onrender.com';

type BuildingKey = 'townhall' | 'sawmill' | 'quarry' | 'farm' | 'goldmine' | 'barracks' | 'warehouse' | 'alchemist';
type UnitKey = 'warrior' | 'archer' | 'cavalry';
type RaceKey = 'human' | 'dwarf' | 'barbarian' | 'orc';

type Player = { id: number; username: string; email?: string; role: string; race?: string | null; crystals: number };
type City = { id: number; name: string; level: number; gold: number; wood: number; stone: number; food: number; science: number; population: number; max_population: number; storage_limit: number; x: number; y: number };
type Building = { id: number; city_id: number; type: BuildingKey; level: number };
type Army = { id: number; city_id: number; unit_type: UnitKey; count: number };
type LogEntry = { id: number; message: string; created_at: string };
type MapCell = { id: number; x: number; y: number; type: string; owner_city_id: number | null; name: string | null };

type State = {
  player: Player;
  city: City;
  buildings: Building[];
  army: Army[];
  log: LogEntry[];
  map: MapCell[];
};

const RACES: Record<RaceKey, { name: string; image: string; bonus1: string; bonus2: string; desc: string }> = {
  human:     { name: 'Люди',     image: humanImg,     bonus1: 'Золото +20%',  bonus2: 'Население +10%', desc: 'Торговцы и строители' },
  dwarf:     { name: 'Гномы',    image: dwarfImg,     bonus1: 'Камень +20%',  bonus2: 'Золото +10%',    desc: 'Кузнецы и шахтёры' },
  barbarian: { name: 'Варвары',  image: barbarianImg, bonus1: 'Еда +20%',     bonus2: 'Атака +10%',     desc: 'Воины и охотники' },
  orc:       { name: 'Орки',     image: orcImg,       bonus1: 'Дерево +20%',  bonus2: 'Скорость +10%',  desc: 'Лесные и быстрые' },
};

const BUILDING_NAMES: Record<BuildingKey, { name: string; icon: string; desc: string }> = {
  townhall:  { name: 'Ратуша',        icon: '🏛', desc: 'Увеличивает лимит построек' },
  sawmill:   { name: 'Лесопилка',     icon: '🪵', desc: '+8 дерева/тик' },
  quarry:    { name: 'Карьер',         icon: '🪨', desc: '+6 камня/тик' },
  farm:      { name: 'Ферма',         icon: '🌾', desc: '+10 еды/тик' },
  goldmine:  { name: 'Золотая шахта', icon: '🪙', desc: '+6 золота/тик' },
  barracks:  { name: 'Казарма',       icon: '⚔', desc: 'Позволяет нанимать войска' },
  warehouse: { name: 'Склад',         icon: '📦', desc: 'Увеличивает лимит хранения' },
  alchemist: { name: 'Лаборатория',   icon: '🔬', desc: '+4 науки/тик' },
};

const UNIT_NAMES: Record<UnitKey, { name: string; icon: string }> = {
  warrior: { name: 'Воин',     icon: '🗡' },
  archer:  { name: 'Лучник',   icon: '🏹' },
  cavalry: { name: 'Кавалерия', icon: '🐎' },
};

async function api(path: string, method = 'GET', body?: any, token?: string) {
  const headers: any = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Ошибка сервера');
  return data;
}

function GoldIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#e8c547" stroke="#8a6d1a" strokeWidth="2" /><circle cx="12" cy="12" r="5" fill="#f5d76e" /><circle cx="12" cy="12" r="2" fill="#8a6d1a" /></svg>;
}
function WoodIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="8" rx="4" fill="#8b5a2b" stroke="#5a3a1a" strokeWidth="2" /><ellipse cx="6" cy="12" rx="2" ry="4" fill="#c89b6a" /><ellipse cx="6" cy="12" rx="1" ry="2" fill="#5a3a1a" /></svg>;
}
function StoneIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M4 18 L8 6 L16 4 L20 14 L14 20 Z" fill="#9a9a9a" stroke="#5a5a5a" strokeWidth="2" strokeLinejoin="round" /><path d="M8 6 L10 12 L14 20" stroke="#6a6a6a" strokeWidth="1.5" fill="none" /></svg>;
}
function FoodIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M5 18 Q5 8 12 6 Q19 8 19 18" fill="#d9a441" stroke="#8a6d1a" strokeWidth="2" /><path d="M12 6 V18 M8 10 Q12 8 16 10 M7 14 Q12 12 17 14" stroke="#8a6d1a" strokeWidth="1.5" fill="none" /></svg>;
}
function ScienceIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M9 3 H15 V9 L20 20 H4 L9 9 Z" fill="#4a7fb8" stroke="#2a4a6a" strokeWidth="2" /><circle cx="12" cy="15" r="2" fill="#a0c4ff" /></svg>;
}

function LoginScreen({ onLogin, onRegister }: { onLogin: (token: string) => void; onRegister: (token: string) => void }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
