import { useState, useEffect, useRef } from 'react';
import WorldMap from './components/WorldMap';
import castleVideo from './assets/castle.mp4';
import raceBg from './assets/race-bg.jpg';
import humanImg from './assets/human.png';
import dwarfImg from './assets/dwarf.png';
import barbarianImg from './assets/barbarian.png';
import orcImg from './assets/orc.png';
import townhallImg from './assets/townhall.png';
import cityBgHuman from './assets/bg-human.png';

// === СТЕНА (8 картинок) ===
import wallStraightH from './assets/wall-straight-h.png';
import wallStraightV from './assets/wall-straight-v.png';
import wallCorner1 from './assets/wall-corner-1.png';
import wallCorner2 from './assets/wall-corner-2.png';
import wallCorner3 from './assets/wall-corner-3.png';
import wallCorner4 from './assets/wall-corner-4.png';
import wallGateH from './assets/wall-gate-h.png';
import wallGateV from './assets/wall-gate-v.png';

// === КАРТИНКИ-ИКОНКИ ЗДАНИЙ ===
import iconSawmill from './assets/icon-sawmill.png';
import iconQuarry from './assets/icon-quarry.png';
import iconGoldmine from './assets/icon-goldmine.png';
import iconWarehouse from './assets/icon-warehouse.png';
import iconFarm from './assets/icon-farm.png';
import iconAlchemist from './assets/icon-alchemist.png';
import iconSteelmine from './assets/icon-steelmine.png';
import iconMarket from './assets/icon-market.png';
import iconTower from './assets/icon-tower.png';
import iconSpy from './assets/icon-spy.png';

const API_URL = 'https://kingdoms-world-server.onrender.com';

type BuildingKey = 'townhall' | 'sawmill' | 'quarry' | 'farm' | 'goldmine' | 'barracks' | 'warehouse' | 'alchemist' | 'steelmine' | 'market' | 'tower' | 'spy';
type UnitKey = 'warrior' | 'archer' | 'cavalry';
type RaceKey = 'human' | 'dwarf' | 'barbarian' | 'orc';
type NavTab = 'city' | 'map' | 'army' | 'ratings' | 'messages' | 'missions' | 'shop' | 'science' | 'settings' | 'fullscreen';

type Player = { id: number; username: string; email?: string; role: string; race?: string | null; crystals: number };
type City = { id: number; name: string; level: number; gold: number; wood: number; stone: number; food: number; science: number; steel?: number; population: number; max_population: number; storage_limit: number; x: number; y: number };
type Building = { id: number; city_id: number; type: BuildingKey; level: number; grid_x: number | null; grid_y: number | null };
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

type AdminPlayer = { id: number; username: string; email?: string; role: string; race?: string | null; crystals: number; created_at?: string };

type WorldInfo = {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
};

const RACES: Record<RaceKey, { name: string; image: string; bonus1: string; bonus2: string; desc: string }> = {
  human:     { name: 'Люди',     image: humanImg,     bonus1: 'Золото +20%',  bonus2: '', desc: 'Торговцы и строители' },
  dwarf:     { name: 'Гномы',    image: dwarfImg,     bonus1: 'Дерево +20%',  bonus2: '', desc: 'Кузнецы и шахтёры' },
  barbarian: { name: 'Варвары',  image: barbarianImg, bonus1: 'Камень +20%',  bonus2: '', desc: 'Воины и охотники' },
  orc:       { name: 'Орки',     image: orcImg,       bonus1: 'Сталь +20%',   bonus2: '', desc: 'Лесные и быстрые' },
};

const BUILDING_NAMES: Record<BuildingKey, { name: string; desc: string; cost: Record<string, number> }> = {
  townhall:  { name: 'Ратуша',        desc: 'Увеличивает лимит построек', cost: { wood: 100, stone: 80, gold: 50 } },
  sawmill:   { name: 'Лесопилка',     desc: '+30 дерева/час (+30 за уровень)', cost: { wood: 60,  stone: 40 } },
  quarry:    { name: 'Карьер',         desc: '+30 камня/час (+30 за уровень)', cost: { wood: 60,  stone: 40 } },
  farm:      { name: 'Ферма',         desc: '+15 еды/час (+15 за уровень)', cost: { wood: 50,  stone: 30 } },
  goldmine:  { name: 'Золотая шахта', desc: '+50 золота/час (+50 за уровень)', cost: { wood: 80,  stone: 60 } },
  steelmine: { name: 'Стальная шахта', desc: '+5 стали/час (+5 за уровень)', cost: { wood: 100, stone: 90, gold: 60 } },
  barracks:  { name: 'Казарма',       desc: 'Позволяет нанимать войска',  cost: { wood: 120, stone: 100, gold: 80 } },
  warehouse: { name: 'Склад',         desc: 'Лимит хранения всех ресурсов: +100% на 1 ур., +50% за уровень', cost: { wood: 70,  stone: 50 } },
  alchemist: { name: 'Лаборатория',   desc: '+5 науки/час (+15 за уровень)', cost: { wood: 100, stone: 80, gold: 60 } },
  market:    { name: 'Рынок',         desc: 'Торговля: обмен ресурсами, доход с торговли', cost: { wood: 120, stone: 80, gold: 100 } },
  tower:     { name: 'Башня',         desc: 'Защита города: увеличивает оборону', cost: { wood: 80,  stone: 120, gold: 60 } },
  spy:       { name: 'Разведка',      desc: 'Шпионаж: разведка и тайные операции', cost: { wood: 90,  stone: 60, gold: 120 } },
};

const UNIT_NAMES: Record<UnitKey, { name: string; icon: string }> = {
  warrior: { name: 'Воин',     icon: '🗡' },
  archer:  { name: 'Лучник',   icon: '🏹' },
  cavalry: { name: 'Кавалерия', icon: '🐎' },
};

const RESOURCE_NAMES: Record<string, string> = {
  gold: 'Золото', wood: 'Дерево', stone: 'Камень', food: 'Еда', science: 'Наука', steel: 'Сталь',
};

const GATE_OPEN_MS = 5 * 60 * 1000;
const GATE_CLOSED_MS = 6 * 60 * 60 * 1000;

async function api(path: string, method = 'GET', body?: any, token?: string) {
  const headers: any = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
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
function SteelIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M5 18 L12 4 L19 18 Z" fill="#8a8f99" stroke="#4a4f59" strokeWidth="2" strokeLinejoin="round" /><path d="M8 14 H16" stroke="#c0c5cc" strokeWidth="1.5" /></svg>;
}

const BUILDING_IMAGE: Partial<Record<BuildingKey, string>> = {
  sawmill: iconSawmill,
  quarry: iconQuarry,
  goldmine: iconGoldmine,
  steelmine: iconSteelmine,
  warehouse: iconWarehouse,
  farm: iconFarm,
  alchemist: iconAlchemist,
  market: iconMarket,
  tower: iconTower,
  spy: iconSpy,
};

function BuildingVisual({ type, size = 24, forHex = false }: { type: BuildingKey; size?: number; forHex?: boolean }) {
  const img = BUILDING_IMAGE[type];
  const [imgError, setImgError] = useState(false);

  if (img && !imgError) {
    return (
      <img
        src={img}
        alt={type}
        draggable={false}
        onError={() => setImgError(true)}
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          pointerEvents: 'none',
          display: 'block',
          filter: forHex ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))' : 'none',
        }}
      />
    );
  }

  if (type === 'townhall') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect x="14" y="30" width="36" height="26" fill="#8a8070" stroke="#2a1a0a" strokeWidth="2" />
        <path d="M10 30 L32 12 L54 30 Z" fill="#8a2a1a" stroke="#2a1a0a" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'steelmine') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M6 54 L14 26 L26 20 L40 24 L58 54 Z" fill="#8a8070" stroke="#2a1a0a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M22 54 L22 40 Q32 34 42 40 L42 54 Z" fill="#1a0f08" stroke="#2a1a0a" strokeWidth="2" />
        <rect x="8" y="50" width="10" height="6" rx="1" fill="#c0c5cc" stroke="#2a1a0a" strokeWidth="1.5" />
        <rect x="48" y="48" width="10" height="6" rx="1" fill="#c0c5cc" stroke="#2a1a0a" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="12" y="28" width="40" height="28" fill="#8a8070" stroke="#2a1a0a" strokeWidth="2" />
      <path d="M8 28 L32 10 L56 28 Z" fill="#8a2a1a" stroke="#2a1a0a" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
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
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const body: any = { username: username.trim(), password };
      if (isRegister) body.email = email.trim();
      const data = await api(isRegister ? '/api/register' : '/api/login', 'POST', body);
      if (remember) localStorage.setItem('token', data.token);
      if (isRegister) onRegister(data.token); else onLogin(data.token);
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999 }}>
      <video src={castleVideo} autoPlay loop muted playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0.9) 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: '6%', left: '50%', transform: 'translateX(-50%)', padding: '10px 32px', borderRadius: 40, background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #6ba368', boxShadow: '0 0 30px rgba(107,163,104,0.6)', textAlign: 'center', backdropFilter: 'blur(4px)', zIndex: 10 }}>
        <div style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em', color: '#8fd18f', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>Мир королевств</div>
        <div style={{ marginTop: 2, fontSize: 10, letterSpacing: '0.35em', color: '#7ec8e3' }}>ЛЕГЕНДА НАЧИНАЕТСЯ ЗДЕСЬ</div>
      </div>

      <form onSubmit={handleSubmit} style={{ position: 'absolute', bottom: '4%', left: '50%', transform: 'translateX(-50%)', width: 'min(420px, 92vw)', background: 'linear-gradient(180deg, rgba(20,30,20,0.95), rgba(10,18,15,0.98))', border: '2px solid #6ba368', borderRadius: 14, padding: '16px 20px', boxShadow: '0 12px 40px rgba(0,0,0,0.85), 0 0 30px rgba(107,163,104,0.3)', display: 'flex', flexDirection: 'column', gap: 8, zIndex: 10 }}>
        <div style={{ textAlign: 'center', fontSize: 15, color: '#7ec8e3', letterSpacing: '0.1em', fontWeight: 700 }}>{isRegister ? 'Регистрация' : 'Вход в королевство'}</div>

        {error && (<div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 11, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>)}

        {isRegister && (<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email (для восстановления пароля)" style={{ width: '100%', padding: '9px 12px', background: '#0e1a14', border: '1px solid #4a7a5a', borderRadius: 6, color: '#d8f0e0', fontSize: 13, fontFamily: 'Georgia, serif', outline: 'none', boxSizing: 'border-box' }} />)}

        <div style={{ display: 'flex', gap: 8 }}>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Имя правителя" autoFocus style={{ flex: 1, padding: '9px 12px', background: '#0e1a14', border: '1px solid #4a7a5a', borderRadius: 6, color: '#d8f0e0', fontSize: 13, fontFamily: 'Georgia, serif', outline: 'none' }} />

          <div style={{ flex: 1, position: 'relative' }}>
            <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Пароль" style={{ width: '100%', padding: '9px 36px 9px 12px', background: '#0e1a14', border: '1px solid #4a7a5a', borderRadius: 6, color: '#d8f0e0', fontSize: 13, fontFamily: 'Georgia, serif', outline: 'none', boxSizing: 'border-box' }} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: '#7ec8e3', fontSize: 16, padding: 4, lineHeight: 1 }}>{showPassword ? '🙈' : '👁'}</button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#8fa898' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ cursor: 'pointer' }} />Запомнить меня</label>
          <span style={{ color: '#7ec8e3', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => alert('Обратитесь к администратору для восстановления пароля.')}>Забыли пароль?</span>
        </div>

        <button type="submit" disabled={loading} style={{ marginTop: 4, padding: '10px 0', fontSize: 14, letterSpacing: '0.1em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 8, cursor: loading ? 'wait' : 'pointer', boxShadow: '0 4px 16px rgba(107,163,104,0.5)', opacity: loading ? 0.7 : 1 }}>{loading ? '...' : (isRegister ? '⚔ ЗАРЕГИСТРИРОВАТЬСЯ ⚔' : '⚔ ВОЙТИ ⚔')}</button>

        <div style={{ textAlign: 'center', fontSize: 11, color: '#8fa898' }}>
          {isRegister ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}{' '}
          <span style={{ color: '#7ec8e3', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => { setIsRegister(!isRegister); setError(''); }}>{isRegister ? 'Войти' : 'Зарегистрироваться'}</span>
        </div>
      </form>
    </div>
  );
}

function WorldSelectScreen({ onSelect, onLogout }: { onSelect: (worldId: number, worldName: string) => void; onLogout: () => void }) {
  const [worlds, setWorlds] = useState<WorldInfo[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api('/api/worlds');
        setWorlds(data.worlds || []);
        if (data.worlds && data.worlds.length > 0) setSelected(data.worlds[0].id);
      } catch (err: any) { setError(err.message); }
    };
    load();
  }, []);

  const handleContinue = () => {
    if (!selected) return;
    const world = worlds.find(w => w.id === selected);
    if (!world) return;
    onSelect(world.id, world.name);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999 }}>
      <img src={raceBg} alt="Мир" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.85) 100%)', pointerEvents: 'none' }} />

      <button onClick={onLogout} style={{ position: 'absolute', top: 16, right: 16, zIndex: 20, padding: '8px 16px', background: 'rgba(184,74,58,0.3)', border: '1px solid #b84a3a', borderRadius: 10, color: '#ffb0a0', fontFamily: 'Georgia, serif', fontSize: 12, cursor: 'pointer' }}>Выйти</button>

      <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', padding: '10px 32px', borderRadius: 40, background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #6ba368', boxShadow: '0 0 30px rgba(107,163,104,0.6)', textAlign: 'center', backdropFilter: 'blur(4px)', zIndex: 10 }}>
        <div style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em', color: '#8fd18f', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>Выбор королевства</div>
      </div>

      <div style={{ position: 'relative', zIndex: 10, width: 'min(760px, 94vw)', background: 'linear-gradient(180deg, rgba(20,30,20,0.95), rgba(10,18,15,0.98))', border: '3px solid #6ba368', borderRadius: 16, padding: '20px 24px', boxShadow: '0 20px 60px rgba(0,0,0,0.85), 0 0 40px rgba(107,163,104,0.3)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {error && (<div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 11, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>)}

        {worlds.map(w => {
          const active = selected === w.id;
          return (
            <button key={w.id} type="button" onClick={() => setSelected(w.id)} style={{ padding: '14px 18px', background: active ? 'linear-gradient(180deg, rgba(143,209,143,0.25), rgba(74,127,184,0.25))' : 'rgba(14,26,20,0.7)', border: active ? '2px solid #7ec8e3' : '1px solid #4a7a5a', borderRadius: 12, cursor: 'pointer', color: active ? '#e8f6ff' : '#b8d0c0', fontFamily: 'Georgia, serif', textAlign: 'left', transition: 'all 0.25s ease', boxShadow: active ? '0 0 20px rgba(126,200,227,0.5)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: active ? '#8fd18f' : '#c8b898' }}>{w.name}</div>
                <div style={{ fontSize: 12, color: '#e8c547', marginTop: 2, fontWeight: 700 }}>Тип: экономический</div>
                <div style={{ fontSize: 11, color: '#a8d8b8', marginTop: 6, lineHeight: 1.5 }}>Больше награды за задания · Больше Цитаделей на карте · Цитадель слабее</div>
                <div style={{ fontSize: 11, color: '#a8d8b8', marginTop: 4, lineHeight: 1.5 }}>Кристальная заводь: 30 кристаллов/час · Цитадель 6 ур.: 20 000–50 000 кристаллов · Аукцион: 10–150 кристаллов</div>
              </div>
              {active && <div style={{ fontSize: 18, marginTop: 4 }}>✓</div>}
            </button>
          );
        })}

        <button onClick={handleContinue} disabled={!selected || loading} style={{ padding: '12px 0', fontSize: 15, letterSpacing: '0.12em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 10, cursor: !selected || loading ? 'not-allowed' : 'pointer', boxShadow: '0 6px 24px rgba(107,163,104,0.5)', opacity: !selected || loading ? 0.6 : 1 }}>Продолжить →</button>
      </div>
    </div>
  );
}

function RaceSelectScreen({ onSelect, onLogout }: { onSelect: (race: RaceKey) => void; onLogout: () => void }) {
  const playClick = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = 660;
      gain.gain.setValueAtTime(0.1, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  };
  const [selected, setSelected] = useState<RaceKey>('human');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlay = async () => {
    const ok = confirm(`Вы уверены, что хотите выбрать расу «${RACES[selected].name}»?\nИзменить её потом будет нельзя.`);
    if (!ok) return;
    playClick();
    setLoading(true); setError('');
    try {
      const token = localStorage.getItem('token');
      await api('/api/set-race', 'POST', { race: selected }, token || undefined);
      onSelect(selected);
    } catch (err: any) { setError(err.message); onSelect(selected); }
    setLoading(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999 }}>
      <button onClick={onLogout} style={{ position: 'absolute', top: 16, right: 16, zIndex: 20, padding: '8px 16px', background: 'rgba(184,74,58,0.3)', border: '1px solid #b84a3a', borderRadius: 10, color: '#ffb0a0', fontFamily: 'Georgia, serif', fontSize: 12, cursor: 'pointer' }}>Выйти</button>
      <img src={raceBg} alt="Мир" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.85) 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', padding: '10px 32px', borderRadius: 40, background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #6ba368', boxShadow: '0 0 30px rgba(107,163,104,0.6)', textAlign: 'center', backdropFilter: 'blur(4px)', zIndex: 10 }}>
        <div style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em', color: '#8fd18f', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>Выбор расы</div>
        <div style={{ marginTop: 2, fontSize: 10, letterSpacing: '0.35em', color: '#7ec8e3' }}>КЕМ БУДЕТЕ ПРАВИТЬ?</div>
      </div>

      <div style={{ position: 'relative', zIndex: 10, width: 'min(860px, 94vw)', background: 'linear-gradient(180deg, rgba(20,30,20,0.95), rgba(10,18,15,0.98))', border: '3px solid #6ba368', borderRadius: 16, padding: '20px 24px', boxShadow: '0 20px 60px rgba(0,0,0,0.85), 0 0 40px rgba(107,163,104,0.3)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {(Object.keys(RACES) as RaceKey[]).map(rk => {
            const r = RACES[rk]; const active = selected === rk;
            return (
              <button key={rk} type="button" onClick={() => { playClick(); setSelected(rk); }} style={{ padding: 0, background: active ? 'linear-gradient(180deg, rgba(143,209,143,0.25), rgba(74,127,184,0.25))' : 'rgba(14,26,20,0.7)', border: active ? '2px solid #7ec8e3' : '1px solid #4a7a5a', borderRadius: 12, cursor: 'pointer', color: active ? '#e8f6ff' : '#b8d0c0', fontFamily: 'Georgia, serif', textAlign: 'center', transition: 'all 0.25s ease', transform: active ? 'scale(1.05)' : 'scale(1)', boxShadow: active ? '0 0 25px rgba(126,200,227,0.7)' : 'none', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ width: '100%', aspectRatio: '1', overflow: 'hidden' }}><img src={r.image} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></div>
                <div style={{ padding: '6px 4px 8px' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: active ? '#8fd18f' : '#c8b898' }}>{r.name}</div>
                  <div style={{ fontSize: 10, color: '#7ec8e3', marginTop: 2 }}>{r.bonus1}</div>
                  {r.bonus2 && <div style={{ fontSize: 10, color: '#7ec8e3' }}>{r.bonus2}</div>}
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ background: 'rgba(14,26,20,0.7)', border: '1px solid #4a7a5a', borderRadius: 10, padding: '10px 14px', textAlign: 'center', fontSize: 13, color: '#c8b898' }}>
          <div><span style={{ color: '#8fd18f', fontWeight: 700 }}>{RACES[selected].name}</span> — {RACES[selected].desc}</div>
          <div style={{ marginTop: 6, fontSize: 12, color: '#7ec8e3' }}>Бонусы: {RACES[selected].bonus1}</div>
        </div>

        {error && (<div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 11, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>)}

        <button onClick={handlePlay} disabled={loading} style={{ padding: '12px 0', fontSize: 15, letterSpacing: '0.12em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 10, cursor: loading ? 'wait' : 'pointer', boxShadow: '0 6px 24px rgba(107,163,104,0.5)', opacity: loading ? 0.7 : 1 }}>{loading ? '...' : '⚔ ИГРАТЬ ⚔'}</button>
      </div>
    </div>
  );
}

function AdminPanel({ token }: { token: string }) {
  const [players, setPlayers] = useState<AdminPlayer[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [resPlayerId, setResPlayerId] = useState<number | ''>('');
  const [resType, setResType] = useState<string>('gold');
  const [resAmount, setResAmount] = useState<number>(100);
  const [cryPlayerId, setCryPlayerId] = useState<number | ''>('');
  const [cryAmount, setCryAmount] = useState<number>(10);

  const loadPlayers = async () => {
    try { const data = await api('/api/admin/players', 'GET', undefined, token); setPlayers(data.players || []); } catch (err: any) { setError(err.message); }
  };
  useEffect(() => { loadPlayers(); }, []);

  const giveResources = async () => {
    if (!resPlayerId) { setError('Выберите игрока'); return; }
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/resources', 'POST', { playerId: resPlayerId, resource: resType, amount: Number(resAmount) }, token);
      setMessage(`Выдано ${resAmount} ${RESOURCE_NAMES[resType]} игроку #${resPlayerId}`);
      await loadPlayers();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const giveCrystals = async () => {
    if (!cryPlayerId) { setError('Выберите игрока'); return; }
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/crystals', 'POST', { playerId: cryPlayerId, amount: Number(cryAmount) }, token);
      setMessage(`Выдано ${cryAmount} кристаллов игроку #${cryPlayerId}`);
      await loadPlayers();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const resetRace = async (playerId: number, username: string) => {
    if (!confirm(`Сбросить расу игроку ${username}? Он сможет выбрать расу заново при следующем входе.`)) return;
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/reset-race', 'POST', { playerId }, token);
      setMessage(`Раса игрока ${username} сброшена`);
      await loadPlayers();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ fontSize: 22, color: '#e8c547', textAlign: 'center', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>👑 Панель администратора</h2>

      {error && <div style={{ background: 'rgba(184,74,58,0.5)', border: '1px solid #b84a3a', borderRadius: 8, padding: 8, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>}
      {message && <div style={{ background: 'rgba(74,127,184,0.4)', border: '1px solid #7ec8e3', borderRadius: 8, padding: 8, color: '#a0d8ff', textAlign: 'center' }}>{message}</div>}

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700, marginBottom: 10 }}>📦 Выдать ресурсы</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <select value={resPlayerId} onChange={e => setResPlayerId(e.target.value ? Number(e.target.value) : '')} style={{ padding: 8, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }}>
            <option value="">— игрок —</option>
            {players.map(p => <option key={p.id} value={p.id}>#{p.id} {p.username}</option>)}
          </select>
          <select value={resType} onChange={e => setResType(e.target.value)} style={{ padding: 8, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }}>
            {Object.keys(RESOURCE_NAMES).map(k => <option key={k} value={k}>{RESOURCE_NAMES[k]}</option>)}
          </select>
          <input type="number" value={resAmount} onChange={e => setResAmount(Number(e.target.value))} style={{ padding: 8, width: 100, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }} />
          <button onClick={giveResources} disabled={loading} style={{ padding: '8px 16px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Выдать</button>
        </div>
      </div>

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700, marginBottom: 10 }}>💎 Выдать кристаллы</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <select value={cryPlayerId} onChange={e => setCryPlayerId(e.target.value ? Number(e.target.value) : '')} style={{ padding: 8, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }}>
            <option value="">— игрок —</option>
            {players.map(p => <option key={p.id} value={p.id}>#{p.id} {p.username}</option>)}
          </select>
          <input type="number" value={cryAmount} onChange={e => setCryAmount(Number(e.target.value))} style={{ padding: 8, width: 100, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }} />
          <button onClick={giveCrystals} disabled={loading} style={{ padding: '8px 16px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Выдать</button>
        </div>
      </div>

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700, marginBottom: 10 }}>📜 Игроки ({players.length})</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ color: '#a89878', borderBottom: '1px solid #4a3a26' }}>
                <th style={{ textAlign: 'left', padding: 6 }}>#</th>
                <th style={{ textAlign: 'left', padding: 6 }}>Имя</th>
                <th style={{ textAlign: 'left', padding: 6 }}>Роль</th>
                <th style={{ textAlign: 'left', padding: 6 }}>Раса</th>
                <th style={{ textAlign: 'right', padding: 6 }}>Кристаллы</th>
                <th style={{ textAlign: 'right', padding: 6 }}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {players.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid #2a2018', color: '#c8b898' }}>
                  <td style={{ padding: 6 }}>{p.id}</td>
                  <td style={{ padding: 6 }}>{p.username}</td>
                  <td style={{ padding: 6 }}>{p.role === 'admin' ? '👑 админ' : 'игрок'}</td>
                  <td style={{ padding: 6 }}>{p.race || '—'}</td>
                  <td style={{ padding: 6, textAlign: 'right' }}>{p.crystals}</td>
                  <td style={{ padding: 6, textAlign: 'right' }}>
                    <button onClick={() => resetRace(p.id, p.username)} disabled={loading} style={{ padding: '4px 10px', background: 'rgba(184,74,58,0.3)', border: '1px solid #b84a3a', borderRadius: 6, color: '#ffb0a0', fontFamily: 'Georgia, serif', fontSize: 11, cursor: 'pointer' }}>Сбросить расу</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MiniMap({ selectedRegion, ownRegion, onPick, cellSize = 30 }: { selectedRegion: number; ownRegion: number; onPick: (idx: number) => void; cellSize?: number }) {
  const cols = 9, rows = 7;
  const cell = cellSize;
  const w = cols * cell;
  const h = rows * cell;
  return (
    <div style={{ position: 'relative', width: w, height: h, background: 'linear-gradient(180deg, #6a7a4a, #4a5a30)', border: '2px solid #c9a227', borderRadius: 6, boxShadow: 'inset 0 0 24px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.6)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), transparent 60%), repeating-linear-gradient(45deg, rgba(0,0,0,0.08) 0 8px, transparent 8px 16px)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 ${cell - 1}px, rgba(0,0,0,0.35) ${cell - 1}px ${cell}px), repeating-linear-gradient(90deg, transparent 0 ${cell - 1}px, rgba(0,0,0,0.35) ${cell - 1}px ${cell}px)` }} />
      {Array.from({ length: cols * rows }).map((_, i) => {
        const x = i % cols, y = Math.floor(i / cols);
        const isSelected = i === selectedRegion;
        const isOwn = i === ownRegion;
        return (
          <div key={i} onClick={() => onPick(i)} title={`Регион ${i + 1}`} style={{ position: 'absolute', left: x * cell + cell / 2 - 5, top: y * cell + cell / 2 - 5, width: 10, height: 10, borderRadius: 3, background: isOwn ? '#ff4a3a' : (isSelected ? '#ffe07a' : (i % 3 === 0 ? 'rgba(255,224,122,0.45)' : 'transparent')), boxShadow: isOwn ? '0 0 8px #ff4a3a' : (isSelected ? '0 0 8px #ffe07a' : 'none'), cursor: 'pointer' }} />
        );
      })}
      <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4, pointerEvents: 'none' }} />
    </div>
  );
}

function GameBottomPanel({
  view, selectedRegion, ownRegion, totalRegions,
  onNav, onLogout, onPickRegion,
  cityOpen, setCityOpen,
  settingsOpen, setSettingsOpen,
  dragMode, setDragMode,
  editorMode, setEditorMode,
}: {
  view: string;
  selectedRegion: number;
  ownRegion: number;
  totalRegions: number;
  onNav: (tab: NavTab) => void;
  onLogout: () => void;
  onPickRegion: (idx: number) => void;
  cityOpen: boolean;
  setCityOpen: (v: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (v: boolean) => void;
  dragMode: boolean;
  setDragMode: (v: boolean) => void;
  editorMode: boolean;
  setEditorMode: (v: boolean) => void;
}) {
  const smallBtn = (label: string, icon: string, onClick: () => void, active = false) => (
    <button onClick={onClick} title={label} style={{ width: 46, height: 46, borderRadius: 10, border: '2px solid #c9a227', background: active ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : 'linear-gradient(180deg, #3a2a18, #1f1408)', color: active ? '#1a1410' : '#ffe07a', fontSize: 18, cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 3px 8px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</button>
  );

  const bigBtn = (label: string, icon: string, onClick: () => void, active = false) => (
    <button onClick={onClick} title={label} style={{ width: 84, height: 56, borderRadius: 10, border: '2px solid #c9a227', background: active ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : 'linear-gradient(180deg, #4a3a22, #2a1e10)', color: active ? '#1a1410' : '#ffe07a', fontSize: 20, cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 4px 10px rgba(0,0,0,0.55)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
      <span>{icon}</span>
      <span style={{ fontSize: 9, letterSpacing: 0.4 }}>{label}</span>
    </button>
  );

  return (
    <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 300, background: 'linear-gradient(180deg, rgba(28,18,10,0.96), rgba(12,8,4,0.98))', borderTop: '3px solid #c9a227', boxShadow: '0 -8px 30px rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '8px 16px 10px 16px' }}>
      {view === 'map' && (
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', justifyContent: 'center', width: '100%', maxWidth: 900 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
            <MiniMap selectedRegion={selectedRegion} ownRegion={ownRegion} onPick={onPickRegion} cellSize={30} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 34, height: 26, background: '#0e1a14', border: '2px solid #c9a227', borderRadius: 4, color: '#ffe07a', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{selectedRegion + 1}</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <button onClick={() => onPickRegion(Math.max(0, selectedRegion - 1))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▲</button>
                  <button onClick={() => onPickRegion(Math.min(totalRegions - 1, selectedRegion + 1))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▼</button>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 34, height: 26, background: '#0e1a14', border: '2px solid #c9a227', borderRadius: 4, color: '#ffe07a', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{(selectedRegion % 9) + 1}</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <button onClick={() => onPickRegion(Math.max(0, selectedRegion - 9))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▲</button>
                  <button onClick={() => onPickRegion(Math.min(totalRegions - 1, selectedRegion + 9))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▼</button>
                </div>
              </div>
              <div style={{ width: 58, height: 58, borderRadius: '50%', border: '2px solid #c9a227', background: 'radial-gradient(circle at 30% 30%, #6a7a4a, #2a3a1a)', position: 'relative', boxShadow: 'inset 0 0 12px rgba(0,0,0,0.6)' }}>
                <div style={{ position: 'absolute', top: 2, left: '50%', transform: 'translateX(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>N</div>
                <div style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>S</div>
                <div style={{ position: 'absolute', left: 2, top: '50%', transform: 'translateY(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>W</div>
                <div style={{ position: 'absolute', right: 2, top: '50%', transform: 'translateY(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>E</div>
                <div style={{ position: 'absolute', left: '50%', top: '50%', width: 6, height: 26, background: 'linear-gradient(180deg, #ff4a3a 50%, #ffe07a 50%)', transform: 'translate(-50%, -50%) rotate(0deg)', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 8 }}>
        {smallBtn('Рейтинг', '🏆', () => onNav('ratings'))}
        {smallBtn('Сетка', '▦', () => setCityOpen(!cityOpen), cityOpen)}

        {bigBtn('Двигать', '✉', () => setDragMode(!dragMode), dragMode)}
        {bigBtn('Миссии', '📜', () => onNav('missions'))}
        {bigBtn('Магазин', '🛒', () => onNav('shop'))}
        {bigBtn('Наука', '🔬', () => onNav('science'))}
        {bigBtn(view === 'city' ? 'На карту' : 'В город', view === 'city' ? '🗺' : '🏰', () => onNav(view === 'city' ? 'map' : 'city'))}

        {smallBtn('Редактор', '✏️', () => setEditorMode(!editorMode), editorMode)}
        {smallBtn('Настройки', '⚙', () => setSettingsOpen(!settingsOpen), settingsOpen)}
      </div>

      <button onClick={onLogout} title="Выйти" style={{ position: 'absolute', right: 14, bottom: 12, width: 46, height: 46, borderRadius: 10, border: '2px solid #ff8a7a', background: 'radial-gradient(circle at 30% 25%, #e06a5a, #7a2a20 75%)', color: '#fff', fontSize: 18, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🚪</button>
    </div>
  );
}

type WallObjType = 'straight' | 'corner' | 'gate';
type WallObj = { id: number; type: WallObjType; x: number; y: number; angle: number; size: number; gateState?: 'closed' | 'opening' | 'open' | 'closing'; gateTimer?: number | null };

export default function App() {
  const [stage, setStage] = useState<'login' | 'world' | 'race' | 'game'>('login');
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<State | null>(null);
  const [view, setView] = useState<'city' | 'map' | 'army' | 'admin'>('city');
  const [buildMenu, setBuildMenu] = useState<{ cellNumber: number; localX: number; localY: number } | null>(null);
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingKey | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(0);

  const [territory, setTerritory] = useState<any>(null);
  const [territoryCells, setTerritoryCells] = useState<any[]>([]);
  const [settlements, setSettlements] = useState<any[]>([]);

  // === РЕДАКТОР ОБЪЕКТОВ ===
  const [editorMode, setEditorMode] = useState(false);
  const [selectedObjId, setSelectedObjId] = useState<number | null>(null);
  const [wallObjects, setWallObjects] = useState<WallObj[]>(() => {
    try {
      const raw = localStorage.getItem('wallObjects');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });
  const [deletedStack, setDeletedStack] = useState<WallObj[]>([]);
  const [draggingObj, setDraggingObj] = useState<{ id: number; offsetX: number; offsetY: number } | null>(null);
  const [nextObjId, setNextObjId] = useState(() => {
    try {
      const raw = localStorage.getItem('wallObjects');
      const arr = raw ? JSON.parse(raw) : [];
      return arr.length ? Math.max(...arr.map((o: any) => o.id)) + 1 : 1;
    } catch { return 1; }
  });

  useEffect(() => {
    try { localStorage.setItem('wallObjects', JSON.stringify(wallObjects)); } catch {}
  }, [wallObjects]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!draggingObj) return;
      setWallObjects(prev => prev.map(o => o.id === draggingObj.id ? { ...o, x: e.clientX - draggingObj.offsetX, y: e.clientY - draggingObj.offsetY } : o));
    };
    const onUp = () => setDraggingObj(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingObj]);

  // === ТАЙМЕР ВОРОТ ===
  useEffect(() => {
    const interval = setInterval(() => {
      setWallObjects(prev => prev.map(o => {
        if (o.type !== 'gate') return o;
        if (!o.gateTimer) return o;
        if (Date.now() < o.gateTimer) return o;
        // Таймер истёк — переключаем состояние
        if (o.gateState === 'opening') return { ...o, gateState: 'open', gateTimer: null };
        if (o.gateState === 'closing') return { ...o, gateState: 'closed', gateTimer: null };
        return o;
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addWallObject = (type: WallObjType) => {
    const obj: WallObj = {
      id: nextObjId,
      type,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      angle: 0,
      size: type === 'straight' ? 50 : type === 'corner' ? 56 : 64,
      gateState: type === 'gate' ? 'closed' : undefined,
      gateTimer: null,
    };
    setNextObjId(n => n + 1);
    setWallObjects(prev => [...prev, obj]);
    setSelectedObjId(obj.id);
  };

  const rotateObj = (id: number, delta: number) => {
    setWallObjects(prev => prev.map(o => o.id === id ? { ...o, angle: o.angle + delta } : o));
  };

  const flipObj = (id: number) => {
    setWallObjects(prev => prev.map(o => o.id === id ? { ...o, angle: o.angle + 180 } : o));
  };

  const deleteObj = (id: number) => {
    const obj = wallObjects.find(o => o.id === id);
    if (obj) setDeletedStack(prev => [...prev, obj]);
    setWallObjects(prev => prev.filter(o => o.id !== id));
    if (selectedObjId === id) setSelectedObjId(null);
  };

  const undoDelete = () => {
    if (deletedStack.length === 0) return;
    const last = deletedStack[deletedStack.length - 1];
    setDeletedStack(prev => prev.slice(0, -1));
    setWallObjects(prev => [...prev, last]);
  };

  const handleGateClick = (obj: WallObj) => {
    if (obj.type !== 'gate') return;
    const now = Date.now();
    if (obj.gateState === 'closed' || !obj.gateState) {
      // Начинаем открытие
      setWallObjects(prev => prev.map(o => o.id === obj.id ? { ...o, gateState: 'opening', gateTimer: now + GATE_OPEN_MS } : o));
    } else if (obj.gateState === 'open') {
      // Начинаем закрытие
      setWallObjects(prev => prev.map(o => o.id === obj.id ? { ...o, gateState: 'closing', gateTimer: now + GATE_CLOSED_MS } : o));
    }
  };

  // === ПАНЕЛЬ НАСТРОЙКИ СЕТКИ ===
  const [cityOpen, setCityOpen] = useState(false);
  const [gCX, setGCX] = useState(() => { try { const v = localStorage.getItem('gridCX'); return v ? Number(v) : 295; } catch { return 295; } });
  const [gCY, setGCY] = useState(() => { try { const v = localStorage.getItem('gridCY'); return v ? Number(v) : 215; } catch { return 215; } });
  const [gStepX, setGStepX] = useState(() => { try { const v = localStorage.getItem('gridStepX'); return v ? Number(v) : 48; } catch { return 48; } });
  const [gStepY, setGStepY] = useState(() => { try { const v = localStorage.getItem('gridStepY'); return v ? Number(v) : 44; } catch { return 44; } });
  const [gCell, setGCell] = useState(() => { try { const v = localStorage.getItem('gridCell'); return v ? Number(v) : 72; } catch { return 72; } });
  const [gSkew, setGSkew] = useState(() => { try { const v = localStorage.getItem('gridSkew'); return v ? Number(v) : 0; } catch { return 0; } });
  const [gTopShrink, setGTopShrink] = useState(() => { try { const v = localStorage.getItem('gridTopShrink'); return v ? Number(v) : 0; } catch { return 0; } });
  const [gRot, setGRot] = useState(() => { try { const v = localStorage.getItem('gridRot'); return v ? Number(v) : 0; } catch { return 0; } });
  const [showCoords, setShowCoords] = useState(false);

  // === ПАНЕЛЬ ДВИЖЕНИЯ РАТУШИ ===
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [thCX, setThCX] = useState(() => { try { const v = localStorage.getItem('thCX'); return v ? Number(v) : 295; } catch { return 295; } });
  const [thCY, setThCY] = useState(() => { try { const v = localStorage.getItem('thCY'); return v ? Number(v) : 215; } catch { return 215; } });
  const [thSize, setThSize] = useState(() => { try { const v = localStorage.getItem('thSize'); return v ? Number(v) : 150; } catch { return 150; } });

  useEffect(() => {
    try {
      localStorage.setItem('gridCX', String(gCX));
      localStorage.setItem('gridCY', String(gCY));
      localStorage.setItem('gridStepX', String(gStepX));
      localStorage.setItem('gridStepY', String(gStepY));
      localStorage.setItem('gridCell', String(gCell));
      localStorage.setItem('gridSkew', String(gSkew));
      localStorage.setItem('gridTopShrink', String(gTopShrink));
      localStorage.setItem('gridRot', String(gRot));
      localStorage.setItem('thCX', String(thCX));
      localStorage.setItem('thCY', String(thCY));
      localStorage.setItem('thSize', String(thSize));
    } catch {}
  }, [gCX, gCY, gStepX, gStepY, gCell, gSkew, gTopShrink, gRot, thCX, thCY, thSize]);

  // === РЕЖИМ ПЕРЕТАСКИВАНИЯ ГЕКСОВ ===
  const [dragMode, setDragMode] = useState(false);
  const [hexPos, setHexPos] = useState<Record<number, { x: number; y: number }>>(() => {
    try {
      const raw = localStorage.getItem('hexPositions');
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  });
  const draggingRef = useRef<{ cellId: number; offsetX: number; offsetY: number } | null>(null);
  const hexPosRef = useRef<Record<number, { x: number; y: number }>>(hexPos);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    hexPosRef.current = hexPos;
    try { localStorage.setItem('hexPositions', JSON.stringify(hexPos)); } catch {}
  }, [hexPos]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const d = draggingRef.current;
      if (!d || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - d.offsetX;
      const y = e.clientY - rect.top - d.offsetY;
      setHexPos(prev => ({ ...prev, [d.cellId]: { x, y } }));
    };
    const onUp = () => {
      draggingRef.current = null;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  const startDrag = (cellId: number, e: React.MouseEvent, defaultX: number, defaultY: number) => {
    if (!dragMode) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cur = hexPosRef.current[cellId] || { x: defaultX, y: defaultY };
    const offsetX = e.clientX - rect.left - cur.x;
    const offsetY = e.clientY - rect.top - cur.y;
    draggingRef.current = { cellId, offsetX, offsetY };
  };

  const loadTerritory = async () => {
    try {
      const t = localStorage.getItem('token');
      if (!t) return;
      const data = await api('/api/territory', 'GET', undefined, t);
      if (data.success) {
        setTerritory((prev: any) => (prev && JSON.stringify(prev) === JSON.stringify(data.territory) ? prev : data.territory));
        setTerritoryCells((prev: any[]) => (JSON.stringify(prev) === JSON.stringify(data.cells || []) ? prev : (data.cells || [])));
        setSettlements((prev: any[]) => (JSON.stringify(prev) === JSON.stringify(data.settlements || []) ? prev : (data.settlements || [])));
      }
    } catch (e) {
      console.warn('Не удалось загрузить территорию:', e);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('token');
    if (saved) { setToken(saved); setStage('world'); }
  }, []);

  useEffect(() => {
    if (stage !== 'game' || !token) return;
    const load = async () => {
      try {
        const data = await api('/api/state', 'GET', undefined, token);
        setState((prev: State | null) => (prev && JSON.stringify(prev) === JSON.stringify(data) ? prev : data));
        if (!data.player.race) setStage('race');
      } catch (err: any) {
        setError(err.message);
        if (err.message.includes('токен')) {
          localStorage.removeItem('token');
          setToken(null);
          setStage('login');
        }
      }
    };
    load();
    loadTerritory();
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, [stage, token]);

  const handleLogin = (t: string) => { setToken(t); setStage('world'); };
  const handleRegister = (t: string) => { setToken(t); setStage('world'); };

  const handleWorldSelect = async (_worldId: number, _worldName: string) => {
    if (!token) { setStage('login'); return; }
    try {
      const data = await api('/api/state', 'GET', undefined, token);
      setState(data);
      if (data.player.race) setStage('game'); else setStage('race');
    } catch (err: any) { setError(err.message); setStage('race'); }
  };

  const handleRaceSelect = (_race: RaceKey) => { setStage('game'); };

  const handleUpgrade = async (type: BuildingKey) => {
    if (!token) return;
    setLoading(true);
    try {
      await api('/api/upgrade', 'POST', { type }, token);
      const data = await api('/api/state', 'GET', undefined, token);
      setState(data);
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const handleBuild = async (type: BuildingKey, gridX: number, gridY: number) => {
    if (!token) return;
    setLoading(true); setError('');
    try {
      await api('/api/build', 'POST', { type, gridX, gridY }, token);
      const data = await api('/api/state', 'GET', undefined, token);
      setState(data);
      setBuildMenu(null);
      loadTerritory();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const handleRecruit = async (unitType: UnitKey) => {
    if (!token) return;
    setLoading(true);
    try {
      await api('/api/recruit', 'POST', { unitType }, token);
      const data = await api('/api/state', 'GET', undefined, token);
      setState(data);
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setState(null);
    setTerritory(null);
    setTerritoryCells([]);
    setSettlements([]);
    setStage('login');
  };

  if (stage === 'login') return <LoginScreen onLogin={handleLogin} onRegister={handleRegister} />;
  if (stage === 'world') return <WorldSelectScreen onSelect={handleWorldSelect} onLogout={handleLogout} />;
  if (stage === 'race') return <RaceSelectScreen onSelect={handleRaceSelect} onLogout={handleLogout} />;

  if (!state) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: '#120d08', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e8c547', fontFamily: 'Georgia, serif', fontSize: 20 }}>Загрузка...</div>
    );
  }

  const { player, city, buildings, army } = state;
  const isAdmin = player.role === 'admin';

  const cityCells = territoryCells.filter(c => c.cell_type === 'city');
  const settlementCells = territoryCells.filter(c => c.cell_type === 'settlement');

  const myRegionIndex = territory
    ? Math.floor((territory.origin_x + 4000) / 1000) + Math.floor((territory.origin_y + 3000) / 1000) * 9
    : -1;

  const totalRegions = 63;
  const ownRegion = myRegionIndex >= 0 ? myRegionIndex : 0;
  const effectiveSelectedRegion = selectedRegion >= 0 ? selectedRegion : ownRegion;

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', fontFamily: 'Georgia, "Times New Roman", serif', color: '#f0e6d2', background: '#1a1208' }}>

      {view !== 'map' && (
        <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px 12px', gap: 8, background: 'linear-gradient(180deg, #1a2a4a 0%, #0e1a30 60%, #0a1424 100%)', borderBottom: '2px solid #c9a227', boxShadow: '0 4px 16px rgba(0,0,0,0.6)', height: 44, boxSizing: 'border-box', overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            {[
              { Icon: GoldIcon, value: city.gold, label: 'Золото' },
              { Icon: WoodIcon, value: city.wood, label: 'Дерево' },
              { Icon: StoneIcon, value: city.stone, label: 'Камень' },
              { Icon: FoodIcon, value: city.food, label: 'Еда' },
            ].map(({ Icon, value, label }) => (
              <div key={label} title={label} style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
                <Icon size={16} />
                <div style={{ fontSize: 12, fontWeight: 700, color: '#ffe07a', textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}>{Math.floor(value)}</div>
              </div>
            ))}
            <div title="Сталь" style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
              <SteelIcon size={16} />
              <div style={{ fontSize: 12, fontWeight: 700, color: '#ffe07a', textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}>{Math.floor(city.steel || 0)}</div>
            </div>
            <div title="Население" style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
              <span style={{ fontSize: 14 }}>👥</span>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#ffe07a', textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}>{city.population}/{city.max_population}</div>
            </div>
          </div>

          <div title="Кристаллы" style={{ position: 'absolute', right: 12, display: 'flex', alignItems: 'center', gap: 4, background: 'linear-gradient(180deg, rgba(60,90,140,0.9) 0%, rgba(30,50,90,0.95) 100%)', border: '1px solid #ffe07a', borderRadius: 6, padding: '2px 6px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 0 10px rgba(255,224,122,0.35)', whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 14 }}>💎</span>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#ffe07a', textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}>{player.crystals}</div>
          </div>
        </div>
      )}

      {view === 'map' && (
        <div title="Кристаллы" style={{ position: 'absolute', top: 12, right: 12, zIndex: 20, display: 'flex', alignItems: 'center', gap: 4, background: 'linear-gradient(180deg, rgba(60,90,140,0.9) 0%, rgba(30,50,90,0.95) 100%)', border: '1px solid #ffe07a', borderRadius: 6, padding: '2px 6px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 0 10px rgba(255,224,122,0.35)', whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 14 }}>💎</span>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#ffe07a', textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}>{player.crystals}</div>
        </div>
      )}

      {view === 'city' && cityOpen && (
        <div style={{ position: 'absolute', top: 52, right: 12, zIndex: 50, background: 'rgba(20,14,8,0.92)', border: '2px solid #c9a227', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#ffe07a', fontFamily: 'Georgia, serif', minWidth: 210 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Настройка сетки</div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setGCX(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>←</button>
            <button onClick={() => setGCY(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↑</button>
            <button onClick={() => setGCY(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↓</button>
            <button onClick={() => setGCX(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>→</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setGStepX(v => Math.max(30, v - 2))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>уже</button>
            <button onClick={() => setGStepX(v => Math.min(120, v + 2))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>шире</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setGStepY(v => Math.max(30, v - 2))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>ниже</button>
            <button onClick={() => setGStepY(v => Math.min(120, v + 2))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>выше</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setGCell(v => Math.max(24, v - 2))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>мельче</button>
            <button onClick={() => setGCell(v => Math.min(120, v + 2))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>крупнее</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setGSkew(v => v - 2)} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>наклон ←</button>
            <button onClick={() => setGSkew(v => v + 2)} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>наклон →</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setGTopShrink(v => v - 2)} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>верх уже</button>
            <button onClick={() => setGTopShrink(v => v + 2)} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>верх шире</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setGRot(v => v - 5)} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>поворот ←</button>
            <button onClick={() => setGRot(v => v + 5)} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>поворот →</button>
          </div>
          <button onClick={() => setShowCoords(!showCoords)} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Показать координаты</button>
          {showCoords && (
            <div style={{ background: '#0e1a14', borderRadius: 6, padding: 8, fontSize: 11, color: '#a8d8b8', userSelect: 'all', lineHeight: 1.6 }}>
              CX = {gCX}, CY = {gCY}<br />
              STEP_X = {gStepX}, STEP_Y = {gStepY}<br />
              CELL_SIZE = {gCell}<br />
              SKEW = {gSkew}, TOP_SHRINK = {gTopShrink}<br />
              ROT = {gRot}
            </div>
          )}
        </div>
      )}

      {view === 'city' && settingsOpen && (
        <div style={{ position: 'absolute', top: 52, right: 12, zIndex: 50, background: 'rgba(20,14,8,0.92)', border: '2px solid #c9a227', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#ffe07a', fontFamily: 'Georgia, serif', minWidth: 210 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Двигать здания</div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThCX(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>←</button>
            <button onClick={() => setThCY(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↑</button>
            <button onClick={() => setThCY(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↓</button>
            <button onClick={() => setThCX(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>→</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThSize(v => Math.max(80, v - 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>меньше</button>
            <button onClick={() => setThSize(v => Math.min(260, v + 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>больше</button>
          </div>
          <button onClick={() => { setThCX(295); setThCY(215); setThSize(150); }} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Сброс ратуши</button>
          <button onClick={() => { setHexPos({}); try { localStorage.removeItem('hexPositions'); } catch {} }} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #b84a3a, #7a2a20)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Сбросить все гексы</button>
          <div style={{ background: '#0e1a14', borderRadius: 6, padding: 8, fontSize: 11, color: '#a8d8b8', userSelect: 'all', lineHeight: 1.6 }}>
            TH_CX = {thCX}, TH_CY = {thCY}<br />
            TH_SIZE = {thSize}<br />
            Сдвинуто гексов: {Object.keys(hexPos).length}
          </div>
        </div>
      )}

      {dragMode && view === 'city' && (
        <div style={{ position: 'absolute', top: 52, left: '50%', transform: 'translateX(-50%)', zIndex: 50, background: 'rgba(20,14,8,0.92)', border: '2px solid #7ec8e3', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#7ec8e3', fontFamily: 'Georgia, serif', fontWeight: 700, boxShadow: '0 0 20px rgba(126,200,227,0.5)' }}>
          ✋ Режим перетаскивания: бери гекс мышкой и двигай
        </div>
      )}

      {editorMode && view === 'city' && (
        <div style={{ position: 'absolute', top: 52, left: '50%', transform: 'translateX(-50%)', zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #ffe07a', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#ffe07a', fontFamily: 'Georgia, serif', fontWeight: 700, boxShadow: '0 0 20px rgba(255,224,122,0.5)' }}>
          ✏️ Редактор объектов: кликни по объекту, чтобы выделить. Тащи мышкой — двигать.
        </div>
      )}

      {/* === ОБЪЕКТЫ СТЕНЫ === */}
      {view === 'city' && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
          {wallObjects.map(obj => {
            let src = '';
            let w = obj.size;
            let h = obj.size;

            if (obj.type === 'straight') {
              // Горизонтальная / вертикальная по углу (0/180 → H, 90/270 → V)
              const a = ((obj.angle % 360) + 360) % 360;
              const isVertical = (a >= 45 && a < 135) || (a >= 225 && a < 315);
              src = isVertical ? wallStraightV : wallStraightH;
              w = isVertical ? 32 : obj.size;
              h = isVertical ? obj.size : 32;
            } else if (obj.type === 'corner') {
              const a = ((obj.angle % 360) + 360) % 360;
              if (a < 45 || a >= 315) src = wallCorner1;
              else if (a < 135) src = wallCorner2;
              else if (a < 225) src = wallCorner3;
              else src = wallCorner4;
              w = obj.size; h = obj.size;
            } else if (obj.type === 'gate') {
              const isOpen = obj.gateState === 'open' || obj.gateState === 'opening' && false;
              // Логика: показываем открытую, если state = 'open' (или 'closing' — пока идёт закрытие, но уже открыто)
              const showOpen = obj.gateState === 'open' || obj.gateState === 'closing';
              src = showOpen ? wallGateV : wallGateH;
              w = obj.size * 1.4; h = obj.size;
            }

            const isSelected = selectedObjId === obj.id;

            return (
              <img
                key={obj.id}
                src={src}
                alt={obj.type}
                draggable={false}
                onMouseDown={(e) => {
                  if (!editorMode) return;
                  e.preventDefault();
                  e.stopPropagation();
                  const rect = (e.currentTarget as HTMLImageElement).getBoundingClientRect();
                  setSelectedObjId(obj.id);
                  setDraggingObj({ id: obj.id, offsetX: e.clientX - rect.left, offsetY: e.clientY - rect.top });
                }}
                onClick={(e) => {
                  if (editorMode) return;
                  if (obj.type === 'gate') { e.stopPropagation(); handleGateClick(obj); }
                }}
                style={{
                  position: 'absolute',
                  left: obj.x - w / 2,
                  top: obj.y - h / 2,
                  width: w,
                  height: h,
                  objectFit: 'contain',
                  transform: `rotate(0deg)`,
                  pointerEvents: editorMode ? 'auto' : (obj.type === 'gate' ? 'auto' : 'none'),
                  cursor: editorMode ? 'grab' : (obj.type === 'gate' ? 'pointer' : 'default'),
                  outline: isSelected ? '3px solid #ffe07a' : 'none',
                  outlineOffset: 2,
                  zIndex: isSelected ? 10 : 1,
                }}
              />
            );
          })}
        </div>
      )}

      <div style={{ position: 'relative', zIndex: 2, height: view !== 'map' ? 'calc(100vh - 44px)' : '100vh', display: 'flex' }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }} ref={containerRef}>

          {view === 'city' && (() => {
            const cityOrder = cityCells.slice().sort((a, b) => a.cell_number - b.cell_number);

            const CX = gCX;
            const CY = gCY;
            const COLS = 9;
            const ROWS = 7;
            const STEP_X = gStepX;
            const STEP_Y = gStepY;
            const CENTER_COLS = [3, 4, 5];
            const CENTER_ROWS = [2, 3, 4];
            const ROT = gRot * Math.PI / 180;

            const TH_CX = thCX;
            const TH_CY = thCY;
            const TH_SIZE = thSize;

            const slots: { x: number; y: number; dist: number }[] = [];
            for (let row = 0; row < ROWS; row++) {
              for (let col = 0; col < COLS; col++) {
                if (row === 0 || row === 1) {
                  if (!((col === 0 || col === 1) || (col === 7 || col === 8))) continue;
                }
                const isCenter = CENTER_COLS.includes(col) && CENTER_ROWS.includes(row);
                if (isCenter) continue;
                const dx0 = (col - (COLS - 1) / 2) * STEP_X + (row - (ROWS - 1) / 2) * gSkew + (col - 4) * (row - 3) * gTopShrink * 0.01;
                const dy0 = (row - (ROWS - 1) / 2) * STEP_Y;
                const x = CX + dx0 * Math.cos(ROT) - dy0 * Math.sin(ROT);
                const y = CY + dx0 * Math.sin(ROT) + dy0 * Math.cos(ROT);
                const dc = Math.abs(col - 4);
                const dr = Math.abs(row - 3);
                const dist = dc * dc + dr * dr;
                slots.push({ x, y, dist });
              }
            }
            slots.sort((a, b) => a.dist - b.dist);
            const positions = slots.slice(0, cityOrder.length);

            const settlementsGroups = settlements.map((s, idx) => {
              const sCells = settlementCells
                .filter(c => c.settlement_id === s.id)
                .sort((a, b) => a.cell_number - b.cell_number)
                .slice(0, 8);
              return { settlement: s, cells: sCells, index: idx };
            });

            const cluster8 = [
              { x: 0, y: -1 }, { x: 1, y: -1 },
              { x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 },
              { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 1 },
            ];

            const settlementCorners = [
              { left: 20, top: 20 },
              { right: 20, top: 20 },
              { left: 20, bottom: 20 },
              { right: 20, bottom: 20 },
            ];

            const CELL_SIZE = gCell;

            return (
              <div style={{
                position: 'absolute', inset: 0, overflow: 'hidden',
                backgroundImage: `url(${cityBgHuman})`, backgroundSize: '100% 100%', backgroundPosition: 'center',
                display: 'flex', flexDirection: 'column', alignItems: 'center', boxSizing: 'border-box',
              }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ position: 'relative', width: 520, height: 500 }}>
                    {cityOrder.map((cell, i) => {
                      const pos = positions[i];
                      if (!pos) return null;
                      const saved = hexPos[cell.id];
                      const x = saved ? saved.x : pos.x;
                      const y = saved ? saved.y : pos.y;
                      const hasBuilding = !!cell.building_id;
                      const bType = cell.building_type as BuildingKey | undefined;
                      const hexStyle: React.CSSProperties = {
                        position: 'absolute', left: x - CELL_SIZE / 2, top: y - CELL_SIZE / 2,
                        width: CELL_SIZE, height: CELL_SIZE,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff', fontSize: 12, fontWeight: 700,
                        cursor: dragMode ? 'grab' : 'pointer',
                        transition: 'all 0.15s ease', boxSizing: 'border-box',
                        textShadow: '0 2px 4px rgba(0,0,0,0.9)',
                        zIndex: dragMode ? 100 : 1,
                        outline: dragMode ? '2px solid rgba(126,200,227,0.8)' : 'none',
                      };

                      if (hasBuilding) {
                        return (
                          <div key={cell.id}
                            title={`Ячейка #${cell.cell_number}${bType ? ' — ' + BUILDING_NAMES[bType]?.name : ''}`}
                            style={{ ...hexStyle, background: 'transparent', clipPath: 'none', overflow: 'visible' }}
                            onMouseEnter={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.transform = 'scale(1.1)'; el.style.zIndex = '10'; } }}
                            onMouseLeave={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.transform = 'scale(1)'; el.style.zIndex = '1'; } }}
                            onMouseDown={(e) => { if (dragMode) startDrag(cell.id, e, pos.x, pos.y); }}
                            onClick={() => {
                              if (dragMode) return;
                              if (bType) setSelectedBuilding(bType);
                            }}
                          >
                            <div style={{
                              position: 'absolute',
                              left: '50%',
                              bottom: -CELL_SIZE * 0.05,
                              transform: 'translateX(-50%)',
                              width: CELL_SIZE * 0.7,
                              height: CELL_SIZE * 0.2,
                              borderRadius: '50%',
                              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0) 80%)',
                              pointerEvents: 'none',
                              zIndex: 0,
                            }} />
                            <div style={{
                              position: 'relative',
                              zIndex: 1,
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              lineHeight: 1,
                            }}>
                              {bType ? (<BuildingVisual type={bType} size={Math.round(CELL_SIZE * 0.7)} forHex />) : null}
                              <span style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                fontSize: 11,
                                color: '#ffffff',
                                fontWeight: 700,
                                textShadow: '0 1px 4px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.8)',
                                whiteSpace: 'nowrap',
                                zIndex: 2,
                                pointerEvents: 'none',
                              }}>{cell.building_level ?? 1}</span>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div key={cell.id}
                          title={`Ячейка #${cell.cell_number}`}
                          style={{
                            ...hexStyle,
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                            background: 'rgba(20,14,8,0.18)',
                          }}
                          onMouseEnter={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.background = 'rgba(255,224,122,0.40)'; el.style.transform = 'scale(1.1)'; el.style.zIndex = '10'; } }}
                          onMouseLeave={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.background = 'rgba(20,14,8,0.18)'; el.style.transform = 'scale(1)'; el.style.zIndex = '1'; } }}
                          onMouseDown={(e) => { if (dragMode) startDrag(cell.id, e, pos.x, pos.y); }}
                          onClick={() => {
                            if (dragMode) return;
                            setBuildMenu({ cellNumber: cell.cell_number, localX: cell.local_x, localY: cell.local_y });
                          }}
                        />
                      );
                    })}

                    <div style={{
                      position: 'absolute',
                      left: TH_CX - TH_SIZE * 0.41,
                      top: TH_CY + TH_SIZE * 0.28,
                      width: TH_SIZE * 0.82,
                      height: TH_SIZE * 0.14,
                      borderRadius: '50%',
                      background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0) 80%)',
                      zIndex: 4,
                      pointerEvents: 'none',
                    }} />

                    <button
                      onClick={() => setSelectedBuilding('townhall')}
                      title="Ратуша"
                      style={{
                        position: 'absolute', left: TH_CX - TH_SIZE / 2, top: TH_CY - TH_SIZE * 0.24,
                        width: TH_SIZE, height: TH_SIZE, padding: 0, border: 'none', background: 'transparent',
                        cursor: 'pointer', transition: 'transform 0.15s ease, filter 0.15s ease', zIndex: 5,
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.filter = 'drop-shadow(0 0 16px rgba(255,224,122,0.9))'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'none'; }}
                    >
                      <img src={townhallImg} alt="Ратуша" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} />
                    </button>
                  </div>
                </div>

                {settlementsGroups.map(({ settlement, cells, index }) => {
                  if (cells.length === 0) return null;
                  const corner = settlementCorners[index % 4];
                  const settlementCellSize = 64;
                  return (
                    <div key={settlement.id} style={{ position: 'absolute', ...corner, width: 360, height: 320 }}>
                      <div style={{ position: 'relative', width: 360, height: 300 }}>
                        {cells.slice(0, 8).map((cell, j) => {
                          const p = cluster8[j];
                          const defaultX = 180 + p.x * (settlementCellSize * 0.86);
                          const defaultY = 140 + p.y * (settlementCellSize * 0.9);
                          const saved = hexPos[cell.id];
                          const centerX = saved ? saved.x : defaultX;
                          const centerY = saved ? saved.y : defaultY;
                          const hasBuilding = !!cell.building_id;
                          const bType = cell.building_type as BuildingKey | undefined;

                          if (hasBuilding) {
                            return (
                              <div key={cell.id}
                                title={`Ячейка #${cell.cell_number}${bType ? ' — ' + BUILDING_NAMES[bType]?.name : ''}`}
                                style={{
                                  position: 'absolute', left: centerX - settlementCellSize / 2, top: centerY - settlementCellSize / 2,
                                  width: settlementCellSize, height: settlementCellSize,
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  cursor: dragMode ? 'grab' : 'pointer',
                                  transition: 'all 0.15s ease', boxSizing: 'border-box',
                                  zIndex: dragMode ? 100 : 1,
                                  outline: dragMode ? '2px solid rgba(126,200,227,0.8)' : 'none',
                                  overflow: 'visible',
                                }}
                                onMouseEnter={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.transform = 'scale(1.1)'; el.style.zIndex = '10'; } }}
                                onMouseLeave={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.transform = 'scale(1)'; el.style.zIndex = '1'; } }}
                                onMouseDown={(e) => { if (dragMode) startDrag(cell.id, e, defaultX, defaultY); }}
                                onClick={() => {
                                  if (dragMode) return;
                                  if (bType) setSelectedBuilding(bType);
                                }}
                              >
                                <div style={{
                                  position: 'absolute',
                                  left: '50%',
                                  bottom: -settlementCellSize * 0.05,
                                  transform: 'translateX(-50%)',
                                  width: settlementCellSize * 0.9,
                                  height: settlementCellSize * 0.25,
                                  borderRadius: '50%',
                                  background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0) 80%)',
                                  pointerEvents: 'none',
                                  zIndex: 0,
                                }} />
                                <div style={{
                                  position: 'relative',
                                  zIndex: 1,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  lineHeight: 1,
                                }}>
                                  {bType ? (<BuildingVisual type={bType} size={Math.round(settlementCellSize * 0.95)} forHex />) : null}
                                  <span style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    fontSize: 13,
                                    color: '#ffffff',
                                    fontWeight: 700,
                                    textShadow: '0 1px 4px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.8)',
                                    whiteSpace: 'nowrap',
                                    zIndex: 2,
                                    pointerEvents: 'none',
                                  }}>{cell.building_level ?? 1}</span>
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div key={cell.id}
                              title={`Ячейка #${cell.cell_number}`}
                              style={{
                                position: 'absolute', left: centerX - settlementCellSize / 2, top: centerY - settlementCellSize / 2,
                                width: settlementCellSize, height: settlementCellSize,
                                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                                background: 'rgba(20,40,20,0.30)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: dragMode ? 'grab' : 'pointer',
                                transition: 'all 0.15s ease', boxSizing: 'border-box',
                                zIndex: dragMode ? 100 : 1,
                                outline: dragMode ? '2px solid rgba(126,200,227,0.8)' : 'none',
                              }}
                              onMouseEnter={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.background = 'rgba(143,209,143,0.45)'; el.style.transform = 'scale(1.1)'; el.style.zIndex = '10'; } }}
                              onMouseLeave={(e) => { if (!dragMode) { const el = e.currentTarget as HTMLDivElement; el.style.background = 'rgba(20,40,20,0.30)'; el.style.transform = 'scale(1)'; el.style.zIndex = '1'; } }}
                              onMouseDown={(e) => { if (dragMode) startDrag(cell.id, e, defaultX, defaultY); }}
                              onClick={() => {
                                if (dragMode) return;
                                setBuildMenu({ cellNumber: cell.cell_number, localX: cell.local_x, localY: cell.local_y });
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {view === 'map' && (
            <WorldMap />
          )}

          {view === 'army' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, gap: 16, overflowY: 'auto' }}>
              <h2 style={{ fontSize: 24, color: '#e8c547', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>Армия</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, maxWidth: 800, width: '100%' }}>
                {army.map(a => {
                  const info = UNIT_NAMES[a.unit_type];
                  return (
                    <div key={a.id} style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <div style={{ fontSize: 28 }}>{info.icon}</div>
                        <div>
                          <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700 }}>{info.name}</div>
                          <div style={{ fontSize: 12, color: '#a89878' }}>В строю: {a.count}</div>
                        </div>
                      </div>
                      <button onClick={() => handleRecruit(a.unit_type)} disabled={loading} style={{ width: '100%', padding: '8px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>Нанять</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === 'admin' && isAdmin && token && (<AdminPanel token={token} />)}
        </div>
      </div>

      {/* === ПАНЕЛЬ УПРАВЛЕНИЯ ВЫБРАННЫМ ОБЪЕКТОМ === */}
      {editorMode && selectedObjId !== null && (() => {
        const obj = wallObjects.find(o => o.id === selectedObjId);
        if (!obj) return null;
        return (
          <div style={{ position: 'fixed', bottom: 110, left: '50%', transform: 'translateX(-50%)', zIndex: 200, background: 'rgba(20,14,8,0.95)', border: '2px solid #ffe07a', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 0 20px rgba(255,224,122,0.5)', fontFamily: 'Georgia, serif', color: '#ffe07a' }}>
            <span style={{ fontSize: 12, marginRight: 4 }}>Объект:</span>
            <button onClick={() => rotateObj(obj.id, -15)} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть влево">↺</button>
            <button onClick={() => rotateObj(obj.id, 15)} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть вправо">↻</button>
            <button onClick={() => flipObj(obj.id)} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Перевернуть (180°)">⇅</button>
            <button onClick={() => deleteObj(obj.id)} style={{ width: 36, height: 36, background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Удалить">🗑</button>
            <button onClick={() => setSelectedObjId(null)} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Снять выделение">✕</button>
          </div>
        );
      })()}

      {/* === ПАНЕЛЬ ДОБАВЛЕНИЯ ОБЪЕКТОВ === */}
      {editorMode && view === 'city' && (
        <div style={{ position: 'fixed', top: 52, right: 12, zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #c9a227', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#ffe07a', fontFamily: 'Georgia, serif', minWidth: 180 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Добавить объект</div>
          <button onClick={() => addWallObject('straight')} style={{ padding: '8px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>+ Стена</button>
          <button onClick={() => addWallObject('corner')} style={{ padding: '8px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>+ Угол</button>
          <button onClick={() => addWallObject('gate')} style={{ padding: '8px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>+ Ворота</button>
          {deletedStack.length > 0 && (
            <button onClick={undoDelete} style={{ padding: '6px 0', background: 'rgba(74,127,184,0.5)', color: '#e8f6ff', border: '1px solid #7ec8e3', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>↶ Вернуть ({deletedStack.length})</button>
          )}
          <div style={{ background: '#0e1a14', borderRadius: 6, padding: 8, fontSize: 11, color: '#a8d8b8', lineHeight: 1.6 }}>
            Объектов: {wallObjects.length}
          </div>
        </div>
      )}

      <GameBottomPanel
        view={view}
        selectedRegion={effectiveSelectedRegion}
        ownRegion={ownRegion}
        totalRegions={totalRegions}
        onNav={(tab) => {
          if (tab === 'city') setView('city');
          else if (tab === 'map') setView('map');
          else if (tab === 'army') setView('army');
          else if (tab === 'ratings') { if (isAdmin) setView('admin'); else alert('Рейтинги в разработке'); }
          else alert('В разработке: ' + tab);
        }}
        onLogout={handleLogout}
        onPickRegion={(idx) => setSelectedRegion(Math.max(0, Math.min(totalRegions - 1, idx)))}
        cityOpen={cityOpen}
        setCityOpen={setCityOpen}
        settingsOpen={settingsOpen}
        setSettingsOpen={setSettingsOpen}
        dragMode={dragMode}
        setDragMode={setDragMode}
        editorMode={editorMode}
        setEditorMode={setEditorMode}
      />

      {selectedBuilding && (() => {
        const b = buildings.find(x => x.type === selectedBuilding);
        const info = BUILDING_NAMES[selectedBuilding];
        if (!b) return null;
        return (
          <div onClick={() => setSelectedBuilding(null)} style={{ position: 'absolute', inset: 0, zIndex: 30, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(440px, 92vw)', background: 'linear-gradient(160deg, #2a1f14, #1e1610)', border: '3px solid #c9a227', borderRadius: 14, padding: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.85)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div><BuildingVisual type={selectedBuilding} size={72} /></div>
                <div style={{ fontSize: 20, color: '#e8c547', fontWeight: 700 }}>{info.name}</div>
              </div>
              <div style={{ fontSize: 13, color: '#a89878', marginBottom: 12 }}>Уровень {b.level}</div>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 12 }}>{info.desc}</div>
              {error && <div style={{ color: '#ffb0a0', fontSize: 12, marginBottom: 8 }}>{error}</div>}
              <button onClick={() => { handleUpgrade(selectedBuilding); }} disabled={loading} style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14, marginBottom: 8 }}>УЛУЧШИТЬ</button>
              <button onClick={() => setSelectedBuilding(null)} style={{ width: '100%', padding: '8px 0', background: 'transparent', color: '#a89878', border: '1px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontSize: 13, cursor: 'pointer' }}>Закрыть</button>
            </div>
          </div>
        );
      })()}

      {buildMenu && (() => {
        return (
          <div onClick={() => setBuildMenu(null)} style={{ position: 'absolute', inset: 0, zIndex: 30, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(520px, 92vw)', maxHeight: '80vh', overflowY: 'auto', background: 'linear-gradient(160deg, #2a1f14, #1e1610)', border: '3px solid #c9a227', borderRadius: 14, padding: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.85)' }}>
              <div style={{ fontSize: 18, color: '#e8c547', fontWeight: 700, marginBottom: 10, textAlign: 'center' }}>Что построить на ячейке #{buildMenu.cellNumber}?</div>
              {error && <div style={{ color: '#ffb0a0', fontSize: 12, marginBottom: 8, textAlign: 'center' }}>{error}</div>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(Object.keys(BUILDING_NAMES) as BuildingKey[]).filter(k => k !== 'townhall' && k !== 'barracks').map(k => {
                  const info = BUILDING_NAMES[k];
                  return (
                    <button key={k} disabled={loading} onClick={() => handleBuild(k, buildMenu.localX, buildMenu.localY)} style={{ padding: '10px 14px', background: 'rgba(30,22,16,0.9)', border: '2px solid #c9a227', borderRadius: 10, color: '#f0e6d2', fontFamily: 'Georgia, serif', textAlign: 'left', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flexShrink: 0 }}><BuildingVisual type={k} size={56} /></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: '#e8c547' }}>{info.name}</div>
                        <div style={{ fontSize: 11, color: '#a89878' }}>{info.desc}</div>
                        <div style={{ fontSize: 11, color: '#7ec8e3', marginTop: 2 }}>Цена: {Object.entries(info.cost).map(([r, v]) => `${RESOURCE_NAMES[r] || r} ${v}`).join(', ')}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button onClick={() => setBuildMenu(null)} style={{ marginTop: 12, width: '100%', padding: '8px 0', background: 'transparent', color: '#a89878', border: '1px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontSize: 13, cursor: 'pointer' }}>Отмена</button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
