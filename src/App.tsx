import { useState, useEffect } from 'react';
import WorldMap from './components/WorldMap';
import castleVideo from './assets/castle.mp4';
import raceBg from './assets/race-bg.jpg';
import humanImg from './assets/human.png';
import dwarfImg from './assets/dwarf.png';
import barbarianImg from './assets/barbarian.png';
import orcImg from './assets/orc.png';
import townhallImg from './assets/townhall.png';
import cityBgHuman from './assets/bg-human.png';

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

type WorldInfo = { id: number; name: string; description: string; is_active: boolean };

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
  editorMode, setEditorMode,
  settingsOpen, setSettingsOpen,
}: {
  view: string;
  selectedRegion: number;
  ownRegion: number;
  totalRegions: number;
  onNav: (tab: NavTab) => void;
  onLogout: () => void;
  onPickRegion: (idx: number) => void;
  editorMode: boolean;
  setEditorMode: (v: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (v: boolean) => void;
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
        {smallBtn('Редактор гексов', '✏️', () => setEditorMode(!editorMode), editorMode)}
        {smallBtn('Настройки ратуши', '⚙', () => setSettingsOpen(!settingsOpen), settingsOpen)}

        {bigBtn('Миссии', '📜', () => onNav('missions'))}
        {bigBtn('Магазин', '🛒', () => onNav('shop'))}
        {bigBtn('Наука', '🔬', () => onNav('science'))}
        {bigBtn(view === 'city' ? 'На карту' : 'В город', view === 'city' ? '🗺' : '🏰', () => onNav(view === 'city' ? 'map' : 'city'))}
      </div>

      <button onClick={onLogout} title="Выйти" style={{ position: 'absolute', right: 14, bottom: 12, width: 46, height: 46, borderRadius: 10, border: '2px solid #ff8a7a', background: 'radial-gradient(circle at 30% 25%, #e06a5a, #7a2a20 75%)', color: '#fff', fontSize: 18, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🚪</button>
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState<'login' | 'world' | 'race' | 'game'>('login');
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<State | null>(null);
  const [view, setView] = useState<'city' | 'map' | 'army' | 'admin'>('city');
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingKey | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(0);

  const [territory, setTerritory] = useState<any>(null);
  const [territoryCells, setTerritoryCells] = useState<any[]>([]);
  const [settlements, setSettlements] = useState<any[]>([]);

  // === РЕДАКТОР ГЕКСОВ ===
  const [editorMode, setEditorMode] = useState(false);
  const [selectedHexId, setSelectedHexId] = useState<number | null>(null);
  const [hexEdit, setHexEdit] = useState<Record<number, { x: number; y: number; size: number; rot: number }>>(() => {
    try { const raw = localStorage.getItem('hexEdit'); return raw ? JSON.parse(raw) : {}; } catch { return {}; }
  });
  const [draggingHex, setDraggingHex] = useState<{ id: number; offsetX: number; offsetY: number } | null>(null);

  useEffect(() => {
    try { localStorage.setItem('hexEdit', JSON.stringify(hexEdit)); } catch {}
  }, [hexEdit]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!draggingHex) return;
      setHexEdit(prev => ({ ...prev, [draggingHex.id]: { ...(prev[draggingHex.id] || { size: 64, rot: 0 }), x: e.clientX - draggingHex.offsetX, y: e.clientY - draggingHex.offsetY } }));
    };
    const onUp = () => setDraggingHex(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingHex]);

  // === НАСТРОЙКИ РАТУШИ ===
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [thCX, setThCX] = useState(() => { try { const v = localStorage.getItem('thCX'); return v ? Number(v) : 0; } catch { return 0; } });
  const [thCY, setThCY] = useState(() => { try { const v = localStorage.getItem('thCY'); return v ? Number(v) : 0; } catch { return 0; } });
  const [thSize, setThSize] = useState(() => { try { const v = localStorage.getItem('thSize'); return v ? Number(v) : 280; } catch { return 280; } });

  useEffect(() => {
    try {
      localStorage.setItem('thCX', String(thCX));
      localStorage.setItem('thCY', String(thCY));
      localStorage.setItem('thSize', String(thSize));
    } catch {}
  }, [thCX, thCY, thSize]);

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

  const handleDemolish = async (type: BuildingKey) => {
    if (!token) return;
    if (!confirm(`Снести «${BUILDING_NAMES[type].name}»? Это действие нельзя отменить.`)) return;
    setLoading(true);
    try {
      await api('/api/demolish', 'POST', { type }, token);
      const data = await api('/api/state', 'GET', undefined, token);
      setState(data);
      setSelectedBuilding(null);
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

      {/* === НАСТРОЙКИ РАТУШИ === */}
      {view === 'city' && settingsOpen && (
        <div style={{ position: 'absolute', top: 52, right: 12, zIndex: 50, background: 'rgba(20,14,8,0.92)', border: '2px solid #c9a227', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#ffe07a', fontFamily: 'Georgia, serif', minWidth: 200 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Двигать ратушу</div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThCX(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>←</button>
            <button onClick={() => setThCY(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↑</button>
            <button onClick={() => setThCY(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↓</button>
            <button onClick={() => setThCX(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>→</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThSize(v => Math.max(80, v - 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>меньше</button>
            <button onClick={() => setThSize(v => Math.min(500, v + 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>больше</button>
          </div>
          <button onClick={() => { setThCX(0); setThCY(0); setThSize(280); }} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Сброс ратуши</button>
          <div style={{ background: '#0e1a14', borderRadius: 6, padding: 8, fontSize: 11, color: '#a8d8b8', userSelect: 'all', lineHeight: 1.6 }}>
            X = {thCX}, Y = {thCY}<br />
            SIZE = {thSize}
          </div>
        </div>
      )}

      {editorMode && view === 'city' && (
        <div style={{ position: 'absolute', top: 52, left: '50%', transform: 'translateX(-50%)', zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #ffe07a', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#ffe07a', fontFamily: 'Georgia, serif', fontWeight: 700, boxShadow: '0 0 20px rgba(255,224,122,0.5)' }}>
          ✏️ Редактор гексов: кликни по гексу, тащи мышкой, крути, меняй размер
        </div>
      )}

      <div style={{ position: 'relative', zIndex: 2, height: view !== 'map' ? 'calc(100vh - 44px)' : '100vh', display: 'flex' }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {view === 'city' && (() => {
            const COLS = 9;
            const ROWS = 7;
            const CENTER_COLS = [3, 4, 5];
            const CENTER_ROWS = [2, 3, 4];
            const BASE_SIZE = 64;
            const BASE_GAP = 6;

            const grid: { col: number; row: number; x: number; y: number; idx: number }[] = [];
            let idx = 0;
            for (let row = 0; row < ROWS; row++) {
              for (let col = 0; col < COLS; col++) {
                if (CENTER_COLS.includes(col) && CENTER_ROWS.includes(row)) continue;
                const x = col * (BASE_SIZE + BASE_GAP);
                const y = row * (BASE_SIZE + BASE_GAP);
                grid.push({ col, row, x, y, idx: idx++ });
              }
            }

            const gridW = COLS * (BASE_SIZE + BASE_GAP) - BASE_GAP;
            const gridH = ROWS * (BASE_SIZE + BASE_GAP) - BASE_GAP;

            const settlementsGroups = settlements.map((s, sidx) => {
              const sCells = settlementCells
                .filter(c => c.settlement_id === s.id)
                .sort((a, b) => a.cell_number - b.cell_number)
                .slice(0, 8);
              return { settlement: s, cells: sCells, index: sidx };
            });

            const cluster8 = [
              { x: 0, y: -1 }, { x: 1, y: -1 },
              { x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 },
              { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 1 },
            ];

            return (
              <div style={{
                position: 'absolute', inset: 0, overflow: 'hidden',
                backgroundImage: `url(${cityBgHuman})`, backgroundSize: '100% 100%', backgroundPosition: 'center',
              }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ position: 'relative', width: gridW, height: gridH }}>
                    {grid.map((g, i) => {
                      const cell = territoryCells.filter(c => c.cell_type === 'city')[i];
                      const edit = hexEdit[g.idx] || { x: g.x, y: g.y, size: BASE_SIZE, rot: 0 };
                      const hasBuilding = cell && cell.building_id;
                      const bType = cell?.building_type as BuildingKey | undefined;
                      const isSelected = selectedHexId === g.idx;

                      return (
                        <div
                          key={g.idx}
                          style={{
                            position: 'absolute',
                            left: edit.x, top: edit.y,
                            width: edit.size, height: edit.size,
                            transform: `rotate(${edit.rot}deg)`,
                            transformOrigin: 'center center',
                            cursor: editorMode ? (isSelected ? 'grabbing' : 'grab') : 'pointer',
                            transition: 'all 0.15s ease',
                            zIndex: isSelected ? 50 : 1,
                            outline: isSelected ? '3px solid #ffe07a' : 'none',
                            outlineOffset: 2,
                          }}
                          onMouseDown={(e) => {
                            if (!editorMode) return;
                            e.preventDefault();
                            e.stopPropagation();
                            const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                            setSelectedHexId(g.idx);
                            setDraggingHex({ id: g.idx, offsetX: e.clientX - rect.left, offsetY: e.clientY - rect.top });
                          }}
                          onClick={(e) => {
                            if (editorMode) return;
                            e.stopPropagation();
                            if (hasBuilding && bType) setSelectedBuilding(bType);
                          }}
                        >
                          {hasBuilding && bType ? (
                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                              <BuildingVisual type={bType} size={Math.round(edit.size * 0.95)} forHex />
                              <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: 12, color: '#fff', fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)', pointerEvents: 'none' }}>{cell?.building_level ?? 1}</span>
                            </div>
                          ) : (
                            <div style={{
                              width: '100%', height: '100%',
                              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                              background: 'rgba(10,8,4,0.55)',
                              boxShadow: 'inset 0 0 0 1px rgba(255,224,122,0.35)',
                            }} />
                          )}
                        </div>
                      );
                    })}

                    <div style={{
                      position: 'absolute',
                      left: `calc(50% + ${thCX}px)`,
                      top: `calc(50% + ${thCY}px)`,
                      transform: 'translate(-50%, -50%)',
                      width: thSize, height: thSize,
                      zIndex: 5,
                    }}>
                      <button
                        onClick={() => setSelectedBuilding('townhall')}
                        title="Ратуша"
                        style={{ width: '100%', height: '100%', padding: 0, border: 'none', background: 'transparent', cursor: 'pointer' }}
                      >
                        <img src={townhallImg} alt="Ратуша" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} />
                      </button>
                    </div>
                  </div>
                </div>

                {settlementsGroups.map(({ settlement, cells, index }) => {
                  if (cells.length === 0) return null;
                  const corners = [
                    { left: 20, top: 60 },
                    { right: 20, top: 60 },
                    { left: 20, bottom: 100 },
                    { right: 20, bottom: 100 },
                  ];
                  const corner = corners[index % 4];
                  const settlementCellSize = 64;
                  return (
                    <div key={settlement.id} style={{ position: 'absolute', ...corner, width: 300, height: 260, zIndex: 20 }}>
                      <div style={{ position: 'relative', width: 300, height: 240 }}>
                        {cells.slice(0, 8).map((cell, j) => {
                          const p = cluster8[j];
                          const centerX = 150 + p.x * (settlementCellSize * 0.88);
                          const centerY = 120 + p.y * (settlementCellSize * 0.9);
                          const hasBuilding = !!cell.building_id;
                          const bType = cell.building_type as BuildingKey | undefined;
                          if (!hasBuilding) return null;
                          return (
                            <div key={cell.id}
                              style={{
                                position: 'absolute', left: centerX - settlementCellSize / 2, top: centerY - settlementCellSize / 2,
                                width: settlementCellSize, height: settlementCellSize,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', zIndex: 1, overflow: 'visible',
                              }}
                              onClick={() => { if (bType) setSelectedBuilding(bType); }}
                            >
                              <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>
                                {bType ? (<BuildingVisual type={bType} size={Math.round(settlementCellSize * 0.95)} forHex />) : null}
                                <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: 13, color: '#fff', fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)', pointerEvents: 'none' }}>{cell.building_level ?? 1}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {view === 'map' && <WorldMap />}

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
        editorMode={editorMode}
        setEditorMode={setEditorMode}
        settingsOpen={settingsOpen}
        setSettingsOpen={setSettingsOpen}
      />

      {/* === ПАНЕЛЬ РЕДАКТОРА ГЕКСОВ === */}
      {editorMode && selectedHexId !== null && (() => {
        const edit = hexEdit[selectedHexId] || { x: 0, y: 0, size: 64, rot: 0 };
        return (
          <div style={{ position: 'fixed', bottom: 110, left: '50%', transform: 'translateX(-50%)', zIndex: 200, background: 'rgba(20,14,8,0.95)', border: '2px solid #ffe07a', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 0 20px rgba(255,224,122,0.5)', fontFamily: 'Georgia, serif', color: '#ffe07a' }}>
            <span style={{ fontSize: 12, marginRight: 4 }}>Гекс #{selectedHexId + 1}:</span>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexId]: { ...edit, size: Math.max(24, edit.size - 4) } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Меньше">－</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexId]: { ...edit, size: Math.min(160, edit.size + 4) } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Больше">＋</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexId]: { ...edit, rot: edit.rot - 15 } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть влево">↺</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexId]: { ...edit, rot: edit.rot + 15 } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть вправо">↻</button>
            <button onClick={() => { setHexEdit(prev => { const c = { ...prev }; delete c[selectedHexId]; return c; }); setSelectedHexId(null); }} style={{ width: 36, height: 36, background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontSize: 14 }} title="Сбросить гекс">⭮</button>
            <button onClick={() => { setHexEdit({}); setSelectedHexId(null); }} style={{ padding: '0 10px', height: 36, background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontSize: 11 }} title="Сбросить все гексы">Все</button>
            <button onClick={() => setSelectedHexId(null)} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Снять выделение">✕</button>
          </div>
        );
      })()}

      {selectedBuilding && (() => {
        const b = buildings.find(x => x.type === selectedBuilding);
        const info = BUILDING_NAMES[selectedBuilding];
        if (!b) return null;
        const isTownhall = selectedBuilding === 'townhall';
        return (
          <div onClick={() => setSelectedBuilding(null)} style={{ position: 'absolute', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(440px, 92vw)', background: 'linear-gradient(160deg, #2a1f14, #1e1610)', border: '3px solid #c9a227', borderRadius: 14, padding: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.85)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div><BuildingVisual type={selectedBuilding} size={72} /></div>
                <div style={{ fontSize: 20, color: '#e8c547', fontWeight: 700 }}>{info.name}</div>
              </div>
              <div style={{ fontSize: 13, color: '#a89878', marginBottom: 12 }}>Уровень {b.level}</div>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 12 }}>{info.desc}</div>
              {error && <div style={{ color: '#ffb0a0', fontSize: 12, marginBottom: 8 }}>{error}</div>}
              <button onClick={() => { handleUpgrade(selectedBuilding); }} disabled={loading} style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14, marginBottom: 8 }}>УЛУЧШИТЬ</button>
              {!isTownhall && (
                <button onClick={() => { handleDemolish(selectedBuilding); }} disabled={loading} style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(180deg, #b84a3a, #7a2a20)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14, marginBottom: 8 }}>СНЕСТИ</button>
              )}
              <button onClick={() => setSelectedBuilding(null)} style={{ width: '100%', padding: '8px 0', background: 'transparent', color: '#a89878', border: '1px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontSize: 13, cursor: 'pointer' }}>Закрыть</button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
