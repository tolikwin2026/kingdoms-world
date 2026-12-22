import { useState, useEffect, useRef, useId } from 'react';
import WorldMap from './components/WorldMap';
import castleVideo from './assets/castle.mp4';
import raceBg from './assets/race-bg.jpg';
import humanImg from './assets/human.png';
import dwarfImg from './assets/dwarf.png';
import barbarianImg from './assets/barbarian.png';
import orcImg from './assets/orc.png';
import townhallImg from './assets/townhall.png';
import cityBgHuman from './assets/bg-human.png';

// === СТЕНЫ ===
import wallH from './assets/wall-h.png';
import wallV from './assets/wall-v.png';
import wallDL from './assets/wall-dl.png';
import wallDR from './assets/wall-dr.png';
import wallCorner1 from './assets/wall-corner-1.png';
import wallCorner2 from './assets/wall-corner-2.png';
import wallCorner3 from './assets/wall-corner-3.png';
import wallCorner4 from './assets/wall-corner-4.png';
import wallGateClosed from './assets/wall-gate-closed.png';
import wallGateOpen from './assets/wall-gate-open.png';

// === ИКОНКИ ЗДАНИЙ ===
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

// === МУНИЦИПАЛЬНЫЕ ===
import iconHouse from './assets/icon-house.png';
import iconDiplomacy from './assets/icon-diplomacy.png';
import iconTemple from './assets/icon-temple.png';
import iconClan from './assets/icon-clan.png';
import iconVault from './assets/icon-vault.png';
import iconTavern from './assets/icon-tavern.png';
import iconDungeon from './assets/icon-dungeon.png';

// === СПЕЦИАЛЬНЫЕ ===
import iconServants from './assets/icon-servants.png';
import iconSwordAcademy from './assets/icon-sword-academy.png';
import iconCavalryBarracks from './assets/icon-cavalry-barracks.png';
import iconSkyAcademy from './assets/icon-sky-academy.png';
import iconMonastery from './assets/icon-monastery.png';
import iconConstructionAcademy from './assets/icon-construction-academy.png';
import iconMerchantSchool from './assets/icon-merchant-school.png';
import iconScoutHouse from './assets/icon-scout-house.png';
import iconWatchYard from './assets/icon-watch-yard.png';
import iconDiscoveryAcademy from './assets/icon-discovery-academy.png';

// === РЕСУРСЫ ===
import iconGold from './assets/icon-gold.png';
import iconWood from './assets/icon-wood.png';
import iconStone from './assets/icon-stone.png';
import iconFood from './assets/icon-food.png';
import iconSteel from './assets/icon-steel.png';
import iconPopulation from './assets/icon-population.png';
import iconCrystal from './assets/icon-crystal.png';

// === ДЕЙСТВИЯ ЗДАНИЯ ===
import iconUpgrade from './assets/icon-upgrade.png';
import iconEnter from './assets/icon-enter.png';
import iconDemolish from './assets/icon-demolish.png';
import iconClose from './assets/icon-close.png';

// === КНОПКИ НИЖНЕЙ ПАНЕЛИ ===
import iconBtnExit from './assets/icon-btn-exit.png';
import iconBtnMap from './assets/icon-btn-map.png';
import iconBtnCity from './assets/icon-btn-city.png';
import iconBtnScience from './assets/icon-btn-science.png';
import iconBtnShop from './assets/icon-btn-shop.png';
import iconBtnMissions from './assets/icon-btn-missions.png';
import iconBtnAdmin from './assets/icon-btn-admin.png';

const API_URL = 'https://kingdoms-world-server.onrender.com';

type BuildingKey =
  | 'townhall' | 'sawmill' | 'quarry' | 'farm' | 'goldmine' | 'barracks' | 'warehouse' | 'alchemist' | 'steelmine' | 'market' | 'tower' | 'spy'
  | 'house' | 'diplomacy' | 'temple' | 'clan' | 'vault' | 'tavern' | 'dungeon'
  | 'servants' | 'sword_academy' | 'cavalry_barracks' | 'sky_academy' | 'monastery'
  | 'construction_academy' | 'merchant_school' | 'scout_house' | 'watch_yard' | 'discovery_academy';

type UnitKey = 'warrior' | 'archer' | 'cavalry';
type RaceKey = 'human' | 'dwarf' | 'barbarian' | 'orc';
type NavTab = 'city' | 'map' | 'army' | 'ratings' | 'messages' | 'missions' | 'shop' | 'science' | 'settings' | 'fullscreen';
type GateState = 'open' | 'closing' | 'closed' | 'opening';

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
  townhall:  { name: 'Ратуша',        desc: 'Увеличивает лимит построек и населения', cost: { wood: 100, stone: 80, gold: 50 } },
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

  house:     { name: 'Жилище',        desc: 'Увеличивает население', cost: { wood: 100, stone: 60, gold: 40 } },
  diplomacy: { name: 'Дипкорпус',     desc: 'Дипломатические связи', cost: { wood: 120, stone: 100, gold: 100 } },
  temple:    { name: 'Храм',          desc: 'Духовный центр города', cost: { wood: 150, stone: 150, gold: 100 } },
  clan:      { name: 'Владения клана', desc: 'Клановые владения', cost: { wood: 140, stone: 120, gold: 120 } },
  vault:     { name: 'Хранилище ценностей', desc: 'Хранилище ценностей', cost: { wood: 120, stone: 140, gold: 80 } },
  tavern:    { name: 'Трактир',       desc: 'Отдых и слухи', cost: { wood: 100, stone: 80, gold: 60 } },
  dungeon:   { name: 'Казематы',      desc: 'Темница для пленников', cost: { wood: 90, stone: 150, gold: 50 } },

  servants:             { name: 'Училище служителей',  desc: 'Обучение служителей', cost: { wood: 150, stone: 120, gold: 100 } },
  sword_academy:        { name: 'Академия меча',       desc: 'Обучение воинов', cost: { wood: 180, stone: 150, gold: 150 } },
  cavalry_barracks:     { name: 'Кавалерийские казармы', desc: 'Обучение кавалерии', cost: { wood: 200, stone: 180, gold: 160 } },
  sky_academy:          { name: 'Академия небес',      desc: 'Элитное обучение', cost: { wood: 220, stone: 200, gold: 200 } },
  monastery:            { name: 'Монастырь',           desc: 'Духовная и боевая подготовка', cost: { wood: 160, stone: 200, gold: 120 } },

  merchant_school:      { name: 'Купеческое училище',  desc: 'Обучение купцов', cost: { wood: 150, stone: 120, gold: 100 } },
  scout_house:          { name: 'Дом разведчиков',     desc: 'Подготовка разведчиков', cost: { wood: 160, stone: 130, gold: 120 } },
  watch_yard:           { name: 'Двор дозорных',       desc: 'Подготовка дозорных', cost: { wood: 140, stone: 140, gold: 110 } },
  discovery_academy:    { name: 'Академия открытий',   desc: 'Исследования и открытия', cost: { wood: 200, stone: 180, gold: 170 } },
  construction_academy: { name: 'Строительная академия', desc: 'Обучение строителей', cost: { wood: 180, stone: 160, gold: 130 } },
};

const BUILD_TABS: { key: string; label: string; items: BuildingKey[] }[] = [
  { key: 'dobyvayushchie', label: 'Добывающие', items: ['alchemist', 'sawmill', 'quarry', 'goldmine', 'farm', 'steelmine'] },
  { key: 'municipalnye', label: 'Муниципальные', items: ['house', 'market', 'warehouse', 'diplomacy', 'temple', 'clan', 'vault', 'tavern', 'dungeon'] },
  { key: 'boevye', label: 'Боевые', items: ['servants', 'sword_academy', 'cavalry_barracks', 'sky_academy', 'monastery'] },
  { key: 'specialnye', label: 'Специальные', items: ['merchant_school', 'scout_house', 'watch_yard', 'discovery_academy', 'construction_academy'] },
  { key: 'zashchitnye', label: 'Защитные', items: ['tower'] },
];

const UNIT_NAMES: Record<UnitKey, { name: string; icon: string }> = {
  warrior: { name: 'Воин',     icon: '🗡' },
  archer:  { name: 'Лучник',   icon: '🏹' },
  cavalry: { name: 'Кавалерия', icon: '🐎' },
};

const RESOURCE_NAMES: Record<string, string> = {
  gold: 'Золото', wood: 'Дерево', stone: 'Камень', food: 'Еда', science: 'Наука', steel: 'Сталь',
};

const RESOURCE_ICONS: Record<string, string> = {
  gold: iconGold, wood: iconWood, stone: iconStone, food: iconFood, steel: iconSteel, science: iconCrystal,
};

async function api(path: string, method = 'GET', body?: any, token?: string) {
  const headers: any = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Ошибка сервера');
  return data;
}

function getBuildingOutputText(type: BuildingKey, level: number): string {
  const lvl = Math.max(1, level);
  switch (type) {
    case 'sawmill':   return `${30 * lvl}/час`;
    case 'quarry':    return `${30 * lvl}/час`;
    case 'farm':      return `${15 * lvl}/час`;
    case 'goldmine':  return `${50 * lvl}/час`;
    case 'steelmine': return `${5 * lvl}/час`;
    case 'alchemist': return `${5 + 15 * (lvl - 1)}/час`;
    case 'warehouse': return `${Math.floor(10000 * (2 + 0.5 * (lvl - 1)))}`;
    case 'townhall':  return `${300 + (lvl - 1) * 100} чел.`;
    case 'barracks':  return 'Найм войск';
    case 'tower':     return 'Оборона';
    case 'market':    return 'Торговля';
    case 'spy':       return 'Разведка';
    case 'house':     return `+${10 * lvl} чел.`;
    case 'diplomacy': return 'Дипломатия';
    case 'temple':    return 'Духовность';
    case 'clan':      return 'Клан';
    case 'vault':     return 'Хранилище';
    case 'tavern':    return 'Трактир';
    case 'dungeon':   return 'Казематы';
    case 'servants':             return 'Служители';
    case 'sword_academy':        return 'Воины';
    case 'cavalry_barracks':     return 'Кавалерия';
    case 'sky_academy':          return 'Элита';
    case 'monastery':            return 'Монастырь';
    case 'merchant_school':      return 'Купцы';
    case 'scout_house':          return 'Разведчики';
    case 'watch_yard':           return 'Дозорные';
    case 'discovery_academy':    return 'Открытия';
    case 'construction_academy': return 'Строители';
    default:          return '—';
  }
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
  house: iconHouse,
  diplomacy: iconDiplomacy,
  temple: iconTemple,
  clan: iconClan,
  vault: iconVault,
  tavern: iconTavern,
  dungeon: iconDungeon,
  servants: iconServants,
  sword_academy: iconSwordAcademy,
  cavalry_barracks: iconCavalryBarracks,
  sky_academy: iconSkyAcademy,
  monastery: iconMonastery,
  merchant_school: iconMerchantSchool,
  scout_house: iconScoutHouse,
  watch_yard: iconWatchYard,
  discovery_academy: iconDiscoveryAcademy,
  construction_academy: iconConstructionAcademy,
};

function BuildingVisual({ type, size = 24, forHex = false }: { type: BuildingKey; size?: number; forHex?: boolean }) {
  const img = type === 'townhall' ? townhallImg : BUILDING_IMAGE[type];
  const [imgError, setImgError] = useState(false);

  if (img && !imgError) {
    return (
      <img
        src={img}
        alt={type}
        draggable={false}
        onError={() => setImgError(true)}
        style={{
          width: size, height: size, objectFit: 'contain', pointerEvents: 'none', display: 'block',
          filter: forHex ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))' : 'none',
        }}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="12" y="28" width="40" height="28" fill="#8a8070" stroke="#2a1a0a" strokeWidth="2" />
      <path d="M8 28 L32 10 L56 28 Z" fill="#8a2a1a" stroke="#2a1a0a" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function getWallImage(type: 'straight' | 'corner' | 'gate', angle: number, gateOpen: boolean) {
  const a = ((angle % 360) + 360) % 360;
  if (type === 'straight') {
    if (a < 22.5 || a >= 337.5) return wallH;
    if (a < 67.5) return wallDR;
    if (a < 112.5) return wallV;
    if (a < 157.5) return wallDL;
    if (a < 202.5) return wallH;
    if (a < 247.5) return wallDR;
    if (a < 292.5) return wallV;
    return wallDL;
  }
  if (type === 'corner') {
    if (a < 45 || a >= 315) return wallCorner1;
    if (a < 135) return wallCorner2;
    if (a < 225) return wallCorner3;
    return wallCorner4;
  }
  return gateOpen ? wallGateOpen : wallGateClosed;
}

function formatTime(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function clampMenuPos(x: number, y: number) {
  const margin = 105;
  const maxX = typeof window !== 'undefined' ? window.innerWidth - margin : x;
  const maxY = typeof window !== 'undefined' ? window.innerHeight - margin : y;
  return {
    x: Math.max(margin, Math.min(maxX, x)),
    y: Math.max(margin, Math.min(maxY, y)),
  };
}

const WALL_SIZE = 64;

type WallObj = { id: number; type: 'straight' | 'corner' | 'gate'; x: number; y: number; angle: number; gateOpen?: boolean };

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

function AdminPanel({ token, onRefresh }: { token: string; onRefresh?: () => void }) {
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
      if (onRefresh) onRefresh();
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
      if (onRefresh) onRefresh();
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

  const clearBuildings = async () => {
    if (!confirm('Удалить ВСЕ здания (кроме ратуши) у вашего города и освободить все клетки? Это действие нельзя отменить.')) return;
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/clear-buildings', 'POST', {}, token);
      setMessage('Все здания (кроме ратуши) удалены, клетки освобождены.');
      if (onRefresh) onRefresh();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const cleanupOrphans = async () => {
    if (!confirm('Удалить «мусорные» здания, которые не привязаны ни к одной клетке? (Ратуша и нормальные здания не тронутся.)')) return;
    setError(''); setMessage(''); setLoading(true);
    try {
      const data = await api('/api/admin/cleanup-orphan-buildings', 'POST', {}, token);
      setMessage(`Удалено мусорных зданий: ${data.deleted || 0}`);
      if (onRefresh) onRefresh();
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

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #b84a3a', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#ffb0a0', fontWeight: 700, marginBottom: 10 }}>🧹 Обслуживание</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button onClick={clearBuildings} disabled={loading} style={{ padding: '10px 20px', background: 'linear-gradient(180deg, #b84a3a, #7a2a20)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>Очистить все здания (кроме ратуши)</button>
          <button onClick={cleanupOrphans} disabled={loading} style={{ padding: '10px 20px', background: 'linear-gradient(180deg, #c9a227, #8a6d1a)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>Удалить мусорные здания</button>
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
  thEditorMode, setThEditorMode,
  gridEditorMode, setGridEditorMode,
  isAdmin,
}: {
  view: string;
  selectedRegion: number;
  ownRegion: number;
  totalRegions: number;
  onNav: (tab: NavTab) => void;
  onLogout: () => void;
  onPickRegion: (idx: number) => void;
  thEditorMode: boolean;
  setThEditorMode: (v: boolean) => void;
  gridEditorMode: boolean;
  setGridEditorMode: (v: boolean) => void;
  isAdmin: boolean;
}) {
  const smallBtn = (label: string, icon: string, onClick: () => void, active = false) => (
    <button onClick={onClick} title={label} style={{ width: 46, height: 46, borderRadius: 10, border: '2px solid #c9a227', background: active ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : 'linear-gradient(180deg, #3a2a18, #1f1408)', color: active ? '#1a1410' : '#ffe07a', fontSize: 34, cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 3px 8px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</button>
  );

  const bigBtn = (label: string, icon: React.ReactNode, onClick: () => void, active = false) => (
    <button onClick={onClick} title={label} style={{ width: 84, height: 56, borderRadius: 10, border: '2px solid #c9a227', background: active ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : 'linear-gradient(180deg, #3a2a18, #1f1408)', color: active ? '#1a1410' : '#ffe07a', cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 4px 10px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
      {icon}
    </button>
  );

  const imgIcon = (src: string, alt: string, size = 52) => (
    <img src={src} alt={alt} draggable={false} style={{ width: size, height: size, objectFit: 'contain', display: 'block', pointerEvents: 'none' }} />
  );

  return (
    <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 300, background: 'linear-gradient(180deg, #1a2a4a 0%, #0e1a30 60%, #0a1424 100%)', borderTop: '2px solid #c9a227', boxShadow: '0 -8px 30px rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '8px 16px 10px 16px' }}>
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
        {smallBtn('Редактор ратуши', '🏰', () => { setThEditorMode(!thEditorMode); setGridEditorMode(false); }, thEditorMode)}
        {smallBtn('Редактор сетки', '▦', () => { setGridEditorMode(!gridEditorMode); setThEditorMode(false); }, gridEditorMode)}

        {bigBtn('Миссии', imgIcon(iconBtnMissions, 'Миссии', 52), () => onNav('missions'))}
        {bigBtn('Магазин', imgIcon(iconBtnShop, 'Магазин', 52), () => onNav('shop'))}
        {bigBtn('Наука', imgIcon(iconBtnScience, 'Наука', 52), () => onNav('science'))}
        {bigBtn(view === 'city' ? 'На карту' : 'В город', imgIcon(view === 'city' ? iconBtnMap : iconBtnCity, 'Карта', 52), () => onNav(view === 'city' ? 'map' : 'city'))}
      </div>

      {isAdmin && (
        <button onClick={() => onNav('ratings')} title="Админ" style={{ position: 'absolute', left: 14, bottom: 12, width: 54, height: 54, borderRadius: 10, border: '2px solid #c9a227', background: 'linear-gradient(180deg, #3a2a18, #1f1408)', cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 3px 8px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
          {imgIcon(iconBtnAdmin, 'Админ', 48)}
        </button>
      )}

      <button onClick={onLogout} title="Выйти" style={{ position: 'absolute', right: 14, bottom: 12, width: 54, height: 54, borderRadius: 10, border: '2px solid #ff8a7a', background: 'radial-gradient(circle at 30% 25%, #e06a5a, #7a2a20 75%)', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
        {imgIcon(iconBtnExit, 'Выход', 48)}
      </button>
    </div>
  );
}

function BuildingRadialMenu({
  type, level, x, y, onEnter, onUpgrade, onDemolish, onClose,
}: {
  type: BuildingKey;
  level: number;
  x: number;
  y: number;
  onEnter: () => void;
  onUpgrade: () => void;
  onDemolish: () => void;
  onClose: () => void;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `radialGold-${uid}`;
  const isTownhall = type === 'townhall';

  const roundBtn = (
    iconSrc: string,
    label: string,
    onClick: () => void,
    opts?: { size?: number; danger?: boolean; title?: string }
  ) => {
    const sz = opts?.size ?? 38;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
        <button
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          title={opts?.title || label}
          style={{
            width: sz,
            height: sz,
            borderRadius: '50%',
            border: opts?.danger ? '2px solid #e06a5a' : '2px solid #e8c547',
            background: opts?.danger
              ? 'radial-gradient(circle at 35% 30%, #6b231b, #220a07 80%)'
              : 'radial-gradient(circle at 35% 30%, #3a2e1a, #120c05 80%)',
            boxShadow: opts?.danger
              ? 'inset 0 1px 4px rgba(255,150,130,0.35), 0 0 8px rgba(224,106,90,0.55)'
              : 'inset 0 1px 4px rgba(255,235,160,0.35), 0 0 8px rgba(232,197,71,0.55)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 2,
          }}
        >
          <img
            src={iconSrc}
            alt={label}
            draggable={false}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            style={{ width: sz * 0.6, height: sz * 0.6, objectFit: 'contain', display: 'block', pointerEvents: 'none' }}
          />
        </button>
        <span
          style={{
            fontSize: 9,
            fontWeight: 700,
            color: '#fff3cc',
            textShadow: '0 1px 2px #000, 0 0 4px #000',
            fontFamily: 'Georgia, serif',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {label}
        </span>
      </div>
    );
  };

  return (
    <div
      data-radial-menu="true"
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'fixed',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        width: 180,
        height: 180,
        zIndex: 1200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width="180"
        height="180"
        viewBox="0 0 320 320"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.85))' }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff6c2" />
            <stop offset="30%" stopColor="#e8c547" />
            <stop offset="65%" stopColor="#9a7318" />
            <stop offset="100%" stopColor="#4a3508" />
          </linearGradient>
        </defs>

        <circle cx="160" cy="160" r="148" fill="rgba(18,12,6,0.78)" stroke={`url(#${gradId})`} strokeWidth="10" />
        <circle cx="160" cy="160" r="134" fill="none" stroke="#6b4f14" strokeWidth="3" strokeDasharray="6 6" />

        <g fill="none" stroke={`url(#${gradId})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M160 8 C 200 2, 224 26, 210 48 C 198 66, 170 54, 178 34" />
          <path d="M312 160 C 318 200, 294 224, 272 210 C 254 198, 266 170, 286 178" />
          <path d="M160 312 C 120 318, 96 294, 110 272 C 122 254, 150 266, 142 286" />
          <path d="M8 160 C 2 120, 26 96, 48 110 C 66 122, 54 150, 34 142" />

          <path d="M252 36 C 280 48, 292 78, 276 96 C 264 110, 244 94, 254 78" />
          <path d="M284 252 C 272 280, 242 292, 224 276 C 210 264, 226 244, 242 254" />
          <path d="M68 284 C 40 272, 28 242, 44 224 C 56 210, 76 226, 66 242" />
          <path d="M36 68 C 48 40, 78 28, 96 44 C 110 56, 94 76, 78 66" />
        </g>

        <g fill={`url(#${gradId})`}>
          <circle cx="160" cy="14" r="9" />
          <circle cx="306" cy="160" r="9" />
          <circle cx="160" cy="306" r="9" />
          <circle cx="14" cy="160" r="9" />
        </g>
      </svg>

      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 3 }}>
        {roundBtn(iconEnter, 'Войти', onEnter, { size: 52, title: 'Войти в здание' })}
      </div>

      <div style={{ position: 'absolute', left: '50%', top: 4, transform: 'translateX(-50%)', zIndex: 3 }}>
        {roundBtn(iconUpgrade, 'Улучшить', onUpgrade, { size: 40, title: 'Улучшить здание' })}
      </div>

      {!isTownhall && (
        <div style={{ position: 'absolute', left: 6, bottom: 10, zIndex: 3 }}>
          {roundBtn(iconDemolish, 'Снести', onDemolish, { size: 40, danger: true, title: 'Снести здание' })}
        </div>
      )}

      <div style={{ position: 'absolute', right: 6, bottom: 10, zIndex: 3 }}>
        {roundBtn(iconClose, 'Закрыть', onClose, { size: 40, title: 'Закрыть меню' })}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: -22,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(20,14,8,0.92)',
          border: '2px solid #c9a227',
          borderRadius: 8,
          padding: '2px 10px',
          color: '#ffe07a',
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          fontSize: 10,
          whiteSpace: 'nowrap',
          textShadow: '0 1px 2px #000',
          zIndex: 4,
        }}
      >
        {BUILDING_NAMES[type].name} · ур. {level}
      </div>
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

  const [radialBuilding, setRadialBuilding] = useState<{ type: BuildingKey; level: number; x: number; y: number; buildingId: number } | null>(null);
  const [upgradeModalType, setUpgradeModalType] = useState<BuildingKey | null>(null);
  const [upgradeModalBuildingId, setUpgradeModalBuildingId] = useState<number | null>(null);
  const [enterModalType, setEnterModalType] = useState<BuildingKey | null>(null);
  const [enterModalBuildingId, setEnterModalBuildingId] = useState<number | null>(null);

  const [buildModalTab, setBuildModalTab] = useState<string>('dobyvayushchie');
  const [buildSelected, setBuildSelected] = useState<BuildingKey | null>(null);
  const [buildHover, setBuildHover] = useState<BuildingKey | null>(null);
  const [modalHex, setModalHex] = useState<{ cell: any; area: 'city' | 'settlement'; index: number } | null>(null);
  const [buildLoading, setBuildLoading] = useState(false);

  // === ЗАЩИТА ОТ ГОНОК ЗАПРОСОВ ===
  const stateAbortRef = useRef<AbortController | null>(null);
  const territoryAbortRef = useRef<AbortController | null>(null);

  const refreshAll = async () => {
    if (!token) return;
    // Отменяем все предыдущие запросы (state + territory)
    if (stateAbortRef.current) stateAbortRef.current.abort();
    if (territoryAbortRef.current) territoryAbortRef.current.abort();
    const stateCtrl = new AbortController();
    const terrCtrl = new AbortController();
    stateAbortRef.current = stateCtrl;
    territoryAbortRef.current = terrCtrl;

    try {
      const [stateRes, terrRes] = await Promise.all([
        fetch(`${API_URL}/api/state`, { headers: { Authorization: `Bearer ${token}` }, signal: stateCtrl.signal }),
        fetch(`${API_URL}/api/territory`, { headers: { Authorization: `Bearer ${token}` }, signal: terrCtrl.signal }),
      ]);

      if (stateRes.status === 401 || stateRes.status === 403) {
        localStorage.removeItem('token');
        setToken(null);
        setStage('login');
        return;
      }

      if (stateRes.ok) {
        const data = await stateRes.json();
        setState(prev => (prev && JSON.stringify(prev) === JSON.stringify(data) ? prev : data));
        if (data.player && !data.player.race) setStage('race');
      }

      if (terrRes.ok) {
        const data = await terrRes.json();
        if (data.success) {
          setTerritory((prev: any) => (prev && JSON.stringify(prev) === JSON.stringify(data.territory) ? prev : data.territory));
          setTerritoryCells((prev: any[]) => (JSON.stringify(prev) === JSON.stringify(data.cells || []) ? prev : (data.cells || [])));
          setSettlements((prev: any[]) => (JSON.stringify(prev) === JSON.stringify(data.settlements || []) ? prev : (data.settlements || [])));
        }
      }
    } catch (err: any) {
      // Игнорируем AbortError
      if (err && err.name !== 'AbortError') {
        console.warn('refreshAll error:', err);
      }
    }
  };

  useEffect(() => {
    if (!radialBuilding) return;
    const onDocDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-radial-menu]')) return;
      if (target.closest('[data-building-trigger]')) return;
      setRadialBuilding(null);
    };
    document.addEventListener('pointerdown', onDocDown);
    return () => document.removeEventListener('pointerdown', onDocDown);
  }, [radialBuilding]);

  useEffect(() => {
    if (modalHex) {
      setBuildModalTab('dobyvayushchie');
      setBuildSelected(null);
      setBuildHover(null);
    }
  }, [modalHex]);

  const [wallObjects] = useState<WallObj[]>(() => {
    try { const raw = localStorage.getItem('wallObjects'); return raw ? JSON.parse(raw) : []; }
    catch { return []; }
  });

  const [gateState, setGateState] = useState<GateState>(() => {
    try { const v = localStorage.getItem('gateState'); return (v === 'closing' || v === 'closed' || v === 'opening') ? v : 'open'; }
    catch { return 'open'; }
  });
  const [gateEndTime, setGateEndTime] = useState<number | null>(() => {
    try { const v = localStorage.getItem('gateEndTime'); return v ? Number(v) : null; }
    catch { return null; }
  });
  const [gateModal, setGateModal] = useState(false);
  const [gateHover, setGateHover] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    try {
      localStorage.setItem('gateState', gateState);
      if (gateEndTime) localStorage.setItem('gateEndTime', String(gateEndTime));
      else localStorage.removeItem('gateEndTime');
    } catch {}
  }, [gateState, gateEndTime]);

  useEffect(() => {
    const tick = () => {
      const t = Date.now();
      setNow(t);
      if ((gateState === 'closing' || gateState === 'opening') && gateEndTime && t >= gateEndTime) {
        setGateState(gateState === 'closing' ? 'closed' : 'open');
        setGateEndTime(null);
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [gateState, gateEndTime]);

  useEffect(() => {
    if ((gateState !== 'closing' && gateState !== 'opening') || !gateEndTime) return;
    const delay = Math.max(0, gateEndTime - Date.now());
    const to = setTimeout(() => {
      setGateState(gateState === 'closing' ? 'closed' : 'open');
      setGateEndTime(null);
    }, delay);
    return () => clearTimeout(to);
  }, [gateState, gateEndTime]);

  const confirmGateAction = () => {
    if (gateState === 'open') {
      setGateState('closing');
      setGateEndTime(Date.now() + 6 * 60 * 60 * 1000);
    } else if (gateState === 'closed') {
      setGateState('opening');
      setGateEndTime(Date.now() + 5 * 60 * 1000);
    }
    setGateModal(false);
  };

  const [thEditorMode, setThEditorMode] = useState(false);
  const [thX, setThX] = useState(() => { try { const v = localStorage.getItem('thX'); return v ? Number(v) : 0; } catch { return 0; } });
  const [thY, setThY] = useState(() => { try { const v = localStorage.getItem('thY'); return v ? Number(v) : 0; } catch { return 0; } });
  const [thSize, setThSize] = useState(() => { try { const v = localStorage.getItem('thSize'); return v ? Number(v) : 280; } catch { return 280; } });
  const [draggingTh, setDraggingTh] = useState<{ startX: number; startY: number } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('thX', String(thX));
      localStorage.setItem('thY', String(thY));
      localStorage.setItem('thSize', String(thSize));
    } catch {}
  }, [thX, thY, thSize]);

  useEffect(() => {
    if (!draggingTh) return;
    const onMove = (e: MouseEvent) => {
      setThX(e.clientX - draggingTh.startX);
      setThY(e.clientY - draggingTh.startY);
    };
    const onUp = () => setDraggingTh(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingTh]);

  const [gridEditorMode, setGridEditorMode] = useState(false);
  const [selectedHexKey, setSelectedHexKey] = useState<string | null>(null);
  const [hoveredHexKey, setHoveredHexKey] = useState<string | null>(null);
  const [defaultHexSize, setDefaultHexSize] = useState(() => {
    try { const v = localStorage.getItem('defaultHexSize'); return v ? Number(v) : 64; } catch { return 64; }
  });
  const [hexEdit, setHexEdit] = useState<Record<string, { x: number; y: number; size: number; rot: number }>>(() => {
    try { const raw = localStorage.getItem('hexGridEdit'); return raw ? JSON.parse(raw) : {}; } catch { return {}; }
  });
  const [draggingHex, setDraggingHex] = useState<{ key: string; offsetX: number; offsetY: number; area: 'city' | 'settlement'; containerId?: string } | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('hexGridEdit', JSON.stringify(hexEdit));
      localStorage.setItem('defaultHexSize', String(defaultHexSize));
    } catch {}
  }, [hexEdit, defaultHexSize]);

  useEffect(() => {
    if (!draggingHex) return;
    const onMove = (e: MouseEvent) => {
      let rect: DOMRect | undefined;
      if (draggingHex.area === 'city') {
        rect = gridRef.current?.getBoundingClientRect();
      } else if (draggingHex.containerId) {
        const el = document.getElementById(draggingHex.containerId);
        rect = el?.getBoundingClientRect();
      }
      if (!rect) return;
      const x = e.clientX - rect.left - draggingHex.offsetX;
      const y = e.clientY - rect.top - draggingHex.offsetY;
      setHexEdit(prev => {
        const cur = prev[draggingHex.key] || { x, y, size: defaultHexSize, rot: 0 };
        return { ...prev, [draggingHex.key]: { ...cur, x, y } };
      });
    };
    const onUp = () => setDraggingHex(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingHex, defaultHexSize]);

  const scaleAllHexes = (delta: number) => {
    setDefaultHexSize(s => Math.max(24, Math.min(220, s + delta)));
    setHexEdit(prev => {
      const next: typeof prev = {};
      for (const k in prev) {
        next[k] = { ...prev[k], size: Math.max(24, Math.min(220, prev[k].size + delta)) };
      }
      return next;
    });
  };

  useEffect(() => {
    const saved = localStorage.getItem('token');
    if (saved) { setToken(saved); setStage('world'); }
  }, []);

  // === АВТООБНОВЛЕНИЕ: единый refreshAll раз в 5 сек ===
  useEffect(() => {
    if (stage !== 'game' || !token) return;
    refreshAll();
    const interval = setInterval(refreshAll, 5000);
    return () => {
      clearInterval(interval);
      if (stateAbortRef.current) stateAbortRef.current.abort();
      if (territoryAbortRef.current) territoryAbortRef.current.abort();
    };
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

  const handleUpgrade = async (type: BuildingKey, buildingId?: number) => {
    if (!token) return;
    setLoading(true); setError('');
    try {
      await api('/api/upgrade', 'POST', { type, buildingId }, token);
      await refreshAll();
    } catch (err: any) {
      setError(err.message);
      await refreshAll();
    }
    setLoading(false);
  };

  const handleDemolish = async (type: BuildingKey, buildingId?: number) => {
    if (!token) return;
    if (!confirm(`Снести «${BUILDING_NAMES[type].name}»? Это действие нельзя отменить.`)) return;
    setLoading(true); setError('');
    try {
      await api('/api/demolish', 'POST', { type, buildingId }, token);
      setSelectedBuilding(null);
      setModalHex(null);
      await refreshAll();
    } catch (err: any) {
      setError(err.message);
      setSelectedBuilding(null);
      setModalHex(null);
      await refreshAll();
    }
    setLoading(false);
  };

  const handleBuild = async (type: BuildingKey, cellId: number, gridX: number, gridY: number) => {
    if (!token) return;
    setBuildLoading(true); setError('');
    try {
      await api('/api/build', 'POST', { type, cellId, gridX, gridY }, token);
      await refreshAll();
      setModalHex(null);
    } catch (err: any) { setError(err.message); }
    setBuildLoading(false);
  };

  const handleRecruit = async (unitType: UnitKey) => {
    if (!token) return;
    setLoading(true);
    try {
      await api('/api/recruit', 'POST', { unitType }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const handleLogout = () => {
    if (stateAbortRef.current) stateAbortRef.current.abort();
    if (territoryAbortRef.current) territoryAbortRef.current.abort();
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
  const cityCells = territoryCells.filter(c => c.cell_type === 'city').sort((a, b) => a.cell_number - b.cell_number);

  const myRegionIndex = territory
    ? Math.floor((territory.origin_x + 4000) / 1000) + Math.floor((territory.origin_y + 3000) / 1000) * 9
    : -1;

  const totalRegions = 63;
  const ownRegion = myRegionIndex >= 0 ? myRegionIndex : 0;
  const effectiveSelectedRegion = selectedRegion >= 0 ? selectedRegion : ownRegion;

  const storageLimit = city.storage_limit || 0;
  const foodLimit = Math.floor(storageLimit * 0.3);
  const steelLimit = Math.floor(storageLimit * 0.3);
  const popLimit = city.max_population || 0;
  const resColor = (value: number, limit: number) => (limit > 0 && value >= limit) ? '#ff5a4a' : '#7dff8a';

  const totalArmy = army.reduce((sum, a) => sum + (a.count || 0), 0);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', fontFamily: 'Georgia, "Times New Roman", serif', color: '#f0e6d2', background: '#1a1208' }}>

      {view !== 'map' && (
        <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2px 10px', gap: 6, background: 'linear-gradient(180deg, #1a2a4a 0%, #0e1a30 60%, #0a1424 100%)', borderBottom: '2px solid #c9a227', boxShadow: '0 4px 16px rgba(0,0,0,0.6)', height: 24, boxSizing: 'border-box', overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            {[
              { img: iconGold, value: city.gold, limit: storageLimit, label: 'Золото' },
              { img: iconWood, value: city.wood, limit: storageLimit, label: 'Дерево' },
              { img: iconStone, value: city.stone, limit: storageLimit, label: 'Камень' },
              { img: iconFood, value: city.food, limit: foodLimit, label: 'Еда' },
              { img: iconSteel, value: city.steel || 0, limit: steelLimit, label: 'Сталь' },
            ].map(({ img, value, limit, label }) => (
              <div key={label} title={`${label}: ${Math.floor(value)} / ${limit}`} style={{ display: 'flex', alignItems: 'center', gap: 3, whiteSpace: 'nowrap' }}>
                <img src={img} alt={label} draggable={false} style={{ width: 13, height: 13, objectFit: 'contain', display: 'block' }} />
                <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: resColor(value, limit), textShadow: '0 1px 2px rgba(0,0,0,0.95)' }}>{Math.floor(value)}</div>
              </div>
            ))}
            <div title={`Население: ${city.population} / ${city.max_population}`} style={{ display: 'flex', alignItems: 'center', gap: 3, whiteSpace: 'nowrap' }}>
              <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 13, height: 13, objectFit: 'contain', display: 'block' }} />
              <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: resColor(city.population, popLimit), textShadow: '0 1px 2px rgba(0,0,0,0.95)' }}>{city.population}/{city.max_population}</div>
            </div>
          </div>
          <div title={`Кристаллы: ${player.crystals}`} style={{ position: 'absolute', right: 10, display: 'flex', alignItems: 'center', gap: 3, background: 'linear-gradient(180deg, rgba(60,90,140,0.9) 0%, rgba(30,50,90,0.95) 100%)', border: '1px solid #ffe07a', borderRadius: 5, padding: '1px 5px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 0 10px rgba(255,224,122,0.35)', whiteSpace: 'nowrap' }}>
            <img src={iconCrystal} alt="Кристаллы" draggable={false} style={{ width: 12, height: 12, objectFit: 'contain', display: 'block' }} />
            <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: '#ffffff', textShadow: '0 1px 2px rgba(0,0,0,0.9)' }}>{player.crystals}</div>
          </div>
        </div>
      )}

      {view === 'map' && (
        <div title={`Кристаллы: ${player.crystals}`} style={{ position: 'absolute', top: 12, right: 12, zIndex: 20, display: 'flex', alignItems: 'center', gap: 3, background: 'linear-gradient(180deg, rgba(60,90,140,0.9) 0%, rgba(30,50,90,0.95) 100%)', border: '1px solid #ffe07a', borderRadius: 5, padding: '1px 5px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 0 10px rgba(255,224,122,0.35)', whiteSpace: 'nowrap' }}>
          <img src={iconCrystal} alt="Кристаллы" draggable={false} style={{ width: 12, height: 12, objectFit: 'contain', display: 'block' }} />
          <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: '#ffffff', textShadow: '0 1px 2px rgba(0,0,0,0.9)' }}>{player.crystals}</div>
        </div>
      )}

      {thEditorMode && view === 'city' && (
        <div style={{ position: 'absolute', top: 30, left: '50%', transform: 'translateX(-50%)', zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #ffe07a', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#ffe07a', fontFamily: 'Georgia, serif', fontWeight: 700, boxShadow: '0 0 20px rgba(255,224,122,0.5)' }}>
          🏰 Редактор ратуши: тащи её мышкой, меняй размер кнопками
        </div>
      )}

      {gridEditorMode && view === 'city' && (
        <div style={{ position: 'absolute', top: 30, left: '50%', transform: 'translateX(-50%)', zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #7ec8e3', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#7ec8e3', fontFamily: 'Georgia, serif', fontWeight: 700, boxShadow: '0 0 20px rgba(126,200,227,0.5)' }}>
          ▦ Редактор сетки: тащи гекс мышкой, крути и меняй размер
        </div>
      )}

      {view === 'city' && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
          {wallObjects.map(obj => {
            const isGate = obj.type === 'gate';
            const gateIsOpen = gateState === 'open' || gateState === 'closing';
            const src = getWallImage(obj.type, obj.angle, isGate ? gateIsOpen : !!obj.gateOpen);
            return (
              <img
                key={obj.id}
                src={src}
                alt={obj.type}
                draggable={false}
                title={isGate ? 'Ворота' : undefined}
                onClick={isGate ? () => setGateModal(true) : undefined}
                onMouseEnter={isGate ? () => setGateHover(true) : undefined}
                onMouseLeave={isGate ? () => setGateHover(false) : undefined}
                style={{
                  position: 'absolute',
                  left: obj.x - WALL_SIZE / 2,
                  top: obj.y - WALL_SIZE / 2,
                  width: WALL_SIZE,
                  height: WALL_SIZE,
                  objectFit: 'contain',
                  pointerEvents: isGate ? 'auto' : 'none',
                  cursor: isGate ? 'pointer' : 'default',
                  filter: isGate && gateHover ? 'brightness(1.25) drop-shadow(0 0 10px rgba(255,224,122,0.9))' : 'none',
                  transition: 'filter 0.15s ease',
                }}
              />
            );
          })}
          {wallObjects.filter(o => o.type === 'gate').map(g => (
            (gateState === 'closing' || gateState === 'opening') && (
              <div key={`gate-timer-${g.id}`} style={{ position: 'absolute', left: g.x, top: g.y - WALL_SIZE / 2 - 12, transform: 'translate(-50%, -50%)', background: 'rgba(20,14,8,0.9)', border: '1px solid #c9a227', borderRadius: 6, padding: '1px 6px', fontSize: 11, fontWeight: 700, color: '#ffe07a', fontFamily: 'Georgia, serif', whiteSpace: 'nowrap', textShadow: '0 1px 2px #000', pointerEvents: 'none' }}>
                {formatTime(Math.max(0, (gateEndTime || 0) - now))}
              </div>
            )
          ))}
        </div>
      )}

      <div style={{ position: 'relative', zIndex: 2, height: view !== 'map' ? 'calc(100vh - 24px)' : '100vh', display: 'flex' }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {view === 'city' && (() => {
            const COLS = 9, ROWS = 7;
            const CENTER_COLS = [3, 4, 5];
            const CENTER_ROWS = [1, 2, 3, 4];
            const GAP = 6;

            const baseSize = defaultHexSize;
            const grid: { col: number; row: number; x: number; y: number }[] = [];
            for (let row = 0; row < ROWS; row++) {
              for (let col = 0; col < COLS; col++) {
                if (CENTER_COLS.includes(col) && CENTER_ROWS.includes(row)) continue;
                grid.push({ col, row, x: col * (64 + GAP), y: row * (64 + GAP) });
              }
            }
            const gridW = COLS * (64 + GAP) - GAP;
            const gridH = ROWS * (64 + GAP) - GAP;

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

            const corners = [
              { left: 20, top: 60 },
              { right: 20, top: 60 },
              { left: 20, bottom: 100 },
              { right: 20, bottom: 100 },
            ];

            return (
              <div style={{
                position: 'absolute', inset: 0, overflow: 'hidden',
                backgroundImage: `url(${cityBgHuman})`, backgroundSize: '100% 100%', backgroundPosition: 'center',
              }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div ref={gridRef} style={{ position: 'relative', width: gridW, height: gridH }}>
                    {grid.map((g, i) => {
                      const key = `city-${i}`;
                      const edit = hexEdit[key] || { x: g.x, y: g.y, size: baseSize, rot: 0 };
                      const cell = cityCells[i];
                      const cityBuilding = cell?.building_id ? buildings.find(b => b.id === cell.building_id) : undefined;
                      const hasBuilding = !!cityBuilding;
                      const bType = cityBuilding?.type as BuildingKey | undefined;
                      const isSelected = selectedHexKey === key;
                      const isHovered = hoveredHexKey === key;

                      return (
                        <div
                          key={key}
                          data-building-trigger={hasBuilding ? 'true' : undefined}
                          title={`Гекс #${cell?.cell_number ?? i + 1}${bType ? ' — ' + BUILDING_NAMES[bType]?.name : ''}`}
                          style={{
                            position: 'absolute',
                            left: edit.x, top: edit.y,
                            width: edit.size, height: edit.size,
                            transform: `rotate(${edit.rot}deg)`,
                            transformOrigin: 'center center',
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                            background: !hasBuilding ? (isHovered && !gridEditorMode ? 'rgba(255,224,122,0.45)' : 'rgba(10,8,4,0.55)') : 'transparent',
                            boxShadow: !hasBuilding
                              ? (isHovered && !gridEditorMode ? 'inset 0 0 0 2px #ffe07a' : 'inset 0 0 0 1px rgba(255,224,122,0.35)')
                              : 'none',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: gridEditorMode ? (isSelected ? 'grabbing' : 'grab') : 'pointer',
                            zIndex: isSelected ? 50 : 1,
                            outline: isSelected ? '3px solid #7ec8e3' : 'none',
                            outlineOffset: 2,
                            overflow: 'visible',
                            transition: 'background 0.15s ease',
                          }}
                          onMouseEnter={() => { if (!gridEditorMode && !hasBuilding) setHoveredHexKey(key); }}
                          onMouseLeave={() => { if (hoveredHexKey === key) setHoveredHexKey(null); }}
                          onMouseDown={(e) => {
                            if (!gridEditorMode) return;
                            e.preventDefault();
                            e.stopPropagation();
                            if (!gridRef.current) return;
                            const rect = gridRef.current.getBoundingClientRect();
                            const cur = hexEdit[key] || { x: g.x, y: g.y, size: baseSize, rot: 0 };
                            setSelectedHexKey(key);
                            setDraggingHex({
                              key,
                              area: 'city',
                              offsetX: e.clientX - rect.left - cur.x,
                              offsetY: e.clientY - rect.top - cur.y,
                            });
                          }}
                          onClick={(e) => {
                            if (gridEditorMode) return;
                            e.stopPropagation();
                            setError('');
                            if (hasBuilding && bType && cityBuilding) {
                              const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                              const pos = clampMenuPos(rect.left + rect.width / 2, rect.top + rect.height / 2);
                              setRadialBuilding({ type: bType, level: cityBuilding.level ?? 1, x: pos.x, y: pos.y, buildingId: cityBuilding.id });
                            } else {
                              setRadialBuilding(null);
                              setModalHex({ cell, area: 'city', index: i });
                            }
                          }}
                        >
                          {!hasBuilding && isHovered && !gridEditorMode && (
                            <span style={{ position: 'relative', zIndex: 2, color: '#fff6cc', fontSize: Math.max(9, Math.round(edit.size * 0.14)), fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)', fontFamily: 'Georgia, serif', userSelect: 'none', pointerEvents: 'none', textAlign: 'center', lineHeight: 1.1 }}>
                              + Построить
                            </span>
                          )}
                          {hasBuilding && bType && (
                            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, pointerEvents: 'none' }}>
                              <BuildingVisual type={bType} size={Math.round(edit.size * 0.95)} forHex />
                              <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: Math.max(20, Math.round(edit.size * 0.4)), color: '#fff', fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)' }}>
                                {cityBuilding?.level ?? cell?.building_level ?? 1}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div
                      data-building-trigger="true"
                      onMouseDown={(e) => {
                        if (!thEditorMode) return;
                        e.preventDefault();
                        e.stopPropagation();
                        setDraggingTh({ startX: e.clientX - thX, startY: e.clientY - thY });
                      }}
                      onClick={(e) => {
                        if (thEditorMode || gridEditorMode) return;
                        e.stopPropagation();
                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                        const pos = clampMenuPos(rect.left + rect.width / 2, rect.top + rect.height / 2);
                        const th = buildings.find(x => x.type === 'townhall');
                        setRadialBuilding({ type: 'townhall', level: th?.level ?? 1, x: pos.x, y: pos.y, buildingId: th?.id ?? 0 });
                      }}
                      title="Ратуша"
                      style={{
                        position: 'absolute',
                        left: `calc(50% + ${thX}px)`,
                        top: `calc(50% + ${thY}px)`,
                        transform: 'translate(-50%, -50%)',
                        width: thSize, height: thSize,
                        cursor: thEditorMode ? 'grab' : 'pointer',
                        zIndex: thEditorMode ? 100 : 15,
                        pointerEvents: gridEditorMode ? 'none' : 'auto',
                        outline: 'none',
                        border: 'none',
                        userSelect: 'none',
                      }}
                    >
                      <img src={townhallImg} alt="Ратуша" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none', userSelect: 'none', outline: 'none' }} />
                      <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: Math.max(28, Math.round(thSize * 0.2)), color: '#fff', fontWeight: 700, textShadow: '0 2px 6px rgba(0,0,0,0.95)', pointerEvents: 'none', zIndex: 2 }}>
                        {buildings.find(x => x.type === 'townhall')?.level ?? 1}
                      </span>
                    </div>
                  </div>
                </div>

                {settlementsGroups.map(({ settlement, cells, index }) => {
                  const corner = corners[index % 4];
                  const innerId = `settlement-inner-${settlement.id}`;
                  return (
                    <div key={settlement.id} style={{ position: 'absolute', ...corner, width: 300, height: 260, zIndex: 20 }}>
                      <div id={innerId} style={{ position: 'relative', width: 300, height: 240 }}>
                        {cells.slice(0, 8).map((cell, j) => {
                          const key = `settlement-${settlement.id}-${cell.id}`;
                          const p = cluster8[j];
                          const defSize = defaultHexSize;
                          const defX = 150 + p.x * (defSize * 0.88) - defSize / 2;
                          const defY = 120 + p.y * (defSize * 0.9) - defSize / 2;
                          const edit = hexEdit[key] || { x: defX, y: defY, size: defSize, rot: 0 };
                          const buildingFromState = cell?.building_id ? buildings.find(b => b.id === cell.building_id) : undefined;
                          const hasBuilding = !!buildingFromState;
                          const bType = buildingFromState?.type as BuildingKey | undefined;
                          const isSelected = selectedHexKey === key;
                          const isHovered = hoveredHexKey === key;

                          return (
                            <div
                              key={cell.id}
                              data-building-trigger={hasBuilding ? 'true' : undefined}
                              title={`Ячейка #${cell.cell_number}${bType ? ' — ' + BUILDING_NAMES[bType]?.name : ''}`}
                              style={{
                                position: 'absolute',
                                left: edit.x, top: edit.y,
                                width: edit.size, height: edit.size,
                                transform: `rotate(${edit.rot}deg)`,
                                transformOrigin: 'center center',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: gridEditorMode ? (isSelected ? 'grabbing' : 'grab') : 'pointer',
                                zIndex: isSelected ? 50 : 1,
                                outline: isSelected ? '3px solid #7ec8e3' : 'none',
                                outlineOffset: 2,
                                overflow: 'visible',
                              }}
                              onMouseEnter={() => { if (!gridEditorMode && !hasBuilding) setHoveredHexKey(key); }}
                              onMouseLeave={() => { if (hoveredHexKey === key) setHoveredHexKey(null); }}
                              onMouseDown={(e) => {
                                if (!gridEditorMode) return;
                                e.preventDefault();
                                e.stopPropagation();
                                const el = document.getElementById(innerId);
                                if (!el) return;
                                const rect = el.getBoundingClientRect();
                                const cur = hexEdit[key] || { x: defX, y: defY, size: defSize, rot: 0 };
                                setSelectedHexKey(key);
                                setDraggingHex({
                                  key,
                                  area: 'settlement',
                                  containerId: innerId,
                                  offsetX: e.clientX - rect.left - cur.x,
                                  offsetY: e.clientY - rect.top - cur.y,
                                });
                              }}
                              onClick={(e) => {
                                if (gridEditorMode) return;
                                e.stopPropagation();
                                setError('');
                                if (hasBuilding && bType && buildingFromState) {
                                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                  const pos = clampMenuPos(rect.left + rect.width / 2, rect.top + rect.height / 2);
                                  setRadialBuilding({ type: bType, level: buildingFromState.level ?? 1, x: pos.x, y: pos.y, buildingId: buildingFromState.id });
                                } else {
                                  setRadialBuilding(null);
                                  setModalHex({ cell, area: 'settlement', index: index * 8 + j });
                                }
                              }}
                            >
                              {!hasBuilding && (
                                <div style={{
                                  position: 'absolute', inset: 0,
                                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                                  background: isHovered && !gridEditorMode ? 'rgba(255,224,122,0.45)' : 'rgba(10,8,4,0.55)',
                                  boxShadow: isHovered && !gridEditorMode ? 'inset 0 0 0 2px #ffe07a' : 'inset 0 0 0 1px rgba(255,224,122,0.35)',
                                  pointerEvents: 'none',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  transition: 'background 0.15s ease',
                                }}>
                                  {isHovered && !gridEditorMode && (
                                    <span style={{ color: '#fff6cc', fontSize: Math.max(9, Math.round(edit.size * 0.14)), fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)', fontFamily: 'Georgia, serif', userSelect: 'none', textAlign: 'center', lineHeight: 1.1 }}>
                                      + Построить
                                    </span>
                                  )}
                                </div>
                              )}
                              {hasBuilding && bType && (
                                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, pointerEvents: 'none' }}>
                                  <BuildingVisual type={bType} size={Math.round(edit.size * 0.95)} forHex />
                                  <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: Math.max(20, Math.round(edit.size * 0.4)), color: '#fff', fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)' }}>
                                    {buildingFromState?.level ?? cell.building_level ?? 1}
                                  </span>
                                </div>
                              )}
                              {hasBuilding && gateState === 'closed' && (
                                <span style={{
                                  position: 'absolute',
                                  top: '2%',
                                  left: '50%',
                                  transform: `translate(-50%, -50%) rotate(${-edit.rot}deg)`,
                                  fontSize: Math.max(12, Math.round(edit.size * 0.3)),
                                  fontWeight: 900,
                                  color: '#ff4a3a',
                                  fontFamily: 'Georgia, serif',
                                  textShadow: '0 2px 4px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)',
                                  lineHeight: 1,
                                  pointerEvents: 'none',
                                  zIndex: 5,
                                }}>!</span>
                              )}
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

          {view === 'admin' && isAdmin && token && (
            <AdminPanel token={token} onRefresh={refreshAll} />
          )}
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
          else if (tab === 'ratings') { if (isAdmin) setView('admin'); }
          else alert('В разработке: ' + tab);
        }}
        onLogout={handleLogout}
        onPickRegion={(idx) => setSelectedRegion(Math.max(0, Math.min(totalRegions - 1, idx)))}
        thEditorMode={thEditorMode}
        setThEditorMode={setThEditorMode}
        gridEditorMode={gridEditorMode}
        setGridEditorMode={setGridEditorMode}
        isAdmin={isAdmin}
      />

      {thEditorMode && view === 'city' && (
        <div style={{ position: 'fixed', top: 30, right: 12, zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #c9a227', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#ffe07a', fontFamily: 'Georgia, serif', minWidth: 170 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Ратуша</div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThX(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>←</button>
            <button onClick={() => setThY(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↑</button>
            <button onClick={() => setThY(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↓</button>
            <button onClick={() => setThX(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>→</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThSize(v => Math.max(80, v - 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>－</button>
            <button onClick={() => setThSize(v => Math.min(500, v + 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>＋</button>
          </div>
          <button onClick={() => { setThX(0); setThY(0); setThSize(280); }} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Сброс</button>
          <div style={{ background: '#0e1a14', borderRadius: 6, padding: 6, fontSize: 10, color: '#a8d8b8', userSelect: 'all', lineHeight: 1.5 }}>
            X = {thX}, Y = {thY}<br />
            SIZE = {thSize}
          </div>
        </div>
      )}

      {gridEditorMode && view === 'city' && (
        <div style={{ position: 'fixed', top: 30, right: 12, zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #7ec8e3', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#7ec8e3', fontFamily: 'Georgia, serif', minWidth: 170 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Размер всех гексов</div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => scaleAllHexes(-4)} style={{ flex: 1, padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontWeight: 700 }}>Все －</button>
            <button onClick={() => scaleAllHexes(4)} style={{ flex: 1, padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontWeight: 700 }}>Все ＋</button>
          </div>
          <div style={{ background: '#0e1a14', borderRadius: 6, padding: 6, fontSize: 10, color: '#a8d8b8', textAlign: 'center' }}>
            Размер по умолчанию: {defaultHexSize}px
          </div>
          <button onClick={() => { setHexEdit({}); setSelectedHexKey(null); }} style={{ padding: '6px 0', background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Сбросить все гексы</button>
        </div>
      )}

      {gridEditorMode && selectedHexKey !== null && (() => {
        const edit = hexEdit[selectedHexKey] || { x: 0, y: 0, size: defaultHexSize, rot: 0 };
        return (
          <div style={{ position: 'fixed', bottom: 110, left: '50%', transform: 'translateX(-50%)', zIndex: 200, background: 'rgba(20,14,8,0.95)', border: '2px solid #7ec8e3', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 0 20px rgba(126,200,227,0.5)', fontFamily: 'Georgia, serif', color: '#7ec8e3' }}>
            <span style={{ fontSize: 12, marginRight: 4 }}>Гекс:</span>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, size: Math.max(24, edit.size - 4) } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Меньше">－</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, size: Math.min(220, edit.size + 4) } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Больше">＋</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, rot: edit.rot - 15 } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть влево">↺</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, rot: edit.rot + 15 } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть вправо">↻</button>
            <button onClick={() => { setHexEdit(prev => { const c = { ...prev }; delete c[selectedHexKey]; return c; }); setSelectedHexKey(null); }} style={{ width: 36, height: 36, background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontSize: 14 }} title="Сбросить гекс">⭮</button>
            <button onClick={() => setSelectedHexKey(null)} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Снять выделение">✕</button>
          </div>
        );
      })()}

      {gateModal && (() => {
        const isCounting = gateState === 'closing' || gateState === 'opening';
        const timeStr = formatTime(Math.max(0, (gateEndTime || 0) - now));
        const title = isCounting ? 'Ворота' : (gateState === 'open' ? 'Закрыть ворота?' : 'Открыть ворота?');
        const text = isCounting
          ? (gateState === 'closing' ? `Ворота закроются через ${timeStr}` : `Ворота откроются через ${timeStr}`)
          : (gateState === 'open'
              ? 'Ворота закроются через 6 часов. Посёлки перестанут работать, рабочие и строители уйдут в город.'
              : 'Ворота откроются через 5 минут.');

        return (
          <div onClick={() => setGateModal(false)} style={{ position: 'absolute', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(440px, 92vw)', background: 'linear-gradient(160deg, #2a1f14, #1e1610)', border: '3px solid #c9a227', borderRadius: 14, padding: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.85)' }}>
              <div style={{ fontSize: 18, color: '#e8c547', fontWeight: 700, marginBottom: 10, textAlign: 'center' }}>{title}</div>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 16, textAlign: 'center', lineHeight: 1.5 }}>{text}</div>
              {isCounting ? (
                <button onClick={() => setGateModal(false)} style={{ width: '100%', padding: '9px 0', background: 'transparent', color: '#a89878', border: '1px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontSize: 13, cursor: 'pointer' }}>Закрыть</button>
              ) : (
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={confirmGateAction} style={{ flex: 1, padding: '10px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>Да</button>
                  <button onClick={() => setGateModal(false)} style={{ flex: 1, padding: '10px 0', background: 'linear-gradient(180deg, #5a4a32, #3a2a18)', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>Нет</button>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {modalHex && (() => {
        const cell = modalHex.cell;
        const activeTab = BUILD_TABS.find(t => t.key === buildModalTab) || BUILD_TABS[0];

        return (
          <div onClick={() => setModalHex(null)} style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(760px, 96vw)', maxHeight: '92vh', overflowY: 'auto', background: '#ded6c6', border: '6px solid #a8894a', borderRadius: 6, boxShadow: 'inset 0 0 0 2px #6b5426, 0 20px 60px rgba(0,0,0,0.9)', fontFamily: 'Georgia, "Times New Roman", serif', color: '#2a2010' }}>

              <div style={{ display: 'flex', gap: 4, padding: '10px 12px 0', alignItems: 'flex-end', position: 'relative', zIndex: 2, marginBottom: -2 }}>
                {BUILD_TABS.map(t => {
                  const active = t.key === buildModalTab;
                  return (
                    <button
                      key={t.key}
                      onClick={() => { setBuildModalTab(t.key); setBuildSelected(null); setBuildHover(null); }}
                      style={{
                        padding: '6px 14px',
                        background: active ? '#f2ead8' : '#c9bfa8',
                        border: '2px solid #a8894a',
                        borderBottom: active ? '2px solid #f2ead8' : '2px solid #a8894a',
                        borderRadius: '6px 6px 0 0',
                        fontFamily: 'Georgia, serif',
                        fontWeight: 700,
                        fontSize: 12,
                        color: '#2a2010',
                        cursor: 'pointer',
                        position: 'relative',
                        top: active ? 2 : 0,
                      }}
                    >{t.label}</button>
                  );
                })}
              </div>

              <div style={{ margin: '0 12px', background: '#f2ead8', border: '2px solid #a8894a', borderRadius: 4, padding: 16, minHeight: 240, maxHeight: 320, overflowY: 'auto', position: 'relative', zIndex: 1 }}>
                {activeTab.items.length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#8a7a52', fontStyle: 'italic', fontSize: 13, paddingTop: 80 }}>В разработке</div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, justifyItems: 'center' }}>
                    {activeTab.items.map(k => {
                      const isSel = buildSelected === k;
                      const isHov = buildHover === k;
                      return (
                        <button
                          key={k}
                          type="button"
                          title={BUILDING_NAMES[k].name}
                          onClick={() => setBuildSelected(k)}
                          onMouseEnter={() => setBuildHover(k)}
                          onMouseLeave={() => setBuildHover(null)}
                          style={{
                            position: 'relative',
                            width: 96,
                            height: 96,
                            border: 'none',
                            background: isSel ? 'rgba(126,200,227,0.18)' : (isHov ? 'rgba(255,224,122,0.12)' : 'transparent'),
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 10,
                            boxShadow: isSel ? '0 0 0 3px #7ec8e3, 0 0 22px rgba(126,200,227,0.9)' : (isHov ? '0 0 0 2px #ffe07a, 0 0 14px rgba(255,224,122,0.7)' : 'none'),
                            padding: 0,
                          }}
                        >
                          <BuildingVisual type={k} size={74} />
                          <span style={{ position: 'absolute', top: 2, right: 4, color: '#e8c547', fontSize: 20, fontWeight: 900, textShadow: '0 1px 2px #000', pointerEvents: 'none', lineHeight: 1 }}>+</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div style={{ padding: '10px 18px 16px' }}>
                {buildSelected ? (() => {
                  const info = BUILDING_NAMES[buildSelected];
                  const costEntries = Object.entries(info.cost);
                  const canAfford = costEntries.every(([res, val]) => ((city as any)[res] ?? 0) >= val);
                  const totalCost = costEntries.reduce((s, [, v]) => s + v, 0);
                  const timeStr = formatTime((20 + totalCost * 0.5) * 1000);
                  const popPct = city.max_population > 0 ? Math.min(100, Math.round((city.population / city.max_population) * 100)) : 0;

                  return (
                    <>
                      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{info.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 13 }}>Необходимо</span>
                        {costEntries.map(([res, val]) => {
                          const have = (city as any)[res] ?? 0;
                          const enough = have >= val;
                          return (
                            <span key={res} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              <img src={RESOURCE_ICONS[res] || iconGold} alt={res} draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                              <span style={{ fontSize: 15, fontWeight: 700, color: enough ? '#1f7a1f' : '#c62828' }}>{val}</span>
                            </span>
                          );
                        })}
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginLeft: 8 }}>
                          <span>⏳</span>
                          <span style={{ fontSize: 15, fontWeight: 700, color: '#b86b00', textDecoration: 'underline' }}>{timeStr}</span>
                        </span>
                      </div>

                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Строители</div>
                      <div style={{ position: 'relative', height: 12, background: '#c9bfa8', border: '1px solid #8a7a52', marginBottom: 4 }}>
                        <div style={{ width: `${popPct}%`, height: '100%', background: 'linear-gradient(90deg, #e0d6b8, #f5efdc)' }} />
                        <div style={{ position: 'absolute', left: `calc(${popPct}% - 8px)`, top: -3, width: 16, height: 16, background: '#8a1a1a', border: '2px solid #e8c547', transform: 'rotate(45deg)' }} />
                      </div>
                      <div style={{ textAlign: 'center', fontSize: 12, marginBottom: 10 }}>{city.population} / {city.max_population}</div>

                      {error && <div style={{ color: '#c62828', textAlign: 'center', fontSize: 12, marginBottom: 6 }}>{error}</div>}

                      <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                        <button
                          disabled={!canAfford || buildLoading}
                          onClick={() => { if (cell && buildSelected) handleBuild(buildSelected, cell.id, cell.local_x, cell.local_y); }}
                          style={{
                            padding: '8px 22px',
                            background: canAfford ? 'linear-gradient(180deg, #f3e7b8, #c9a227)' : '#b8b0a0',
                            border: '2px solid #7a6330',
                            borderRadius: 6,
                            fontFamily: 'Georgia, serif',
                            fontWeight: 700,
                            fontSize: 14,
                            color: canAfford ? '#2a2010' : '#6a6050',
                            cursor: (!canAfford || buildLoading) ? 'not-allowed' : 'pointer',
                            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                          }}
                        >Строить</button>
                        <button
                          onClick={() => setModalHex(null)}
                          style={{
                            padding: '8px 22px',
                            background: 'linear-gradient(180deg, #f3e7b8, #c9a227)',
                            border: '2px solid #7a6330',
                            borderRadius: 6,
                            fontFamily: 'Georgia, serif',
                            fontWeight: 700,
                            fontSize: 14,
                            color: '#2a2010',
                            cursor: 'pointer',
                            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                          }}
                        >Отмена</button>
                      </div>
                    </>
                  );
                })() : (
                  <>
                    <div style={{ textAlign: 'center', fontSize: 13, color: '#6a6050', marginBottom: 10 }}>Выберите здание</div>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <button
                        onClick={() => setModalHex(null)}
                        style={{
                          padding: '8px 22px',
                          background: 'linear-gradient(180deg, #f3e7b8, #c9a227)',
                          border: '2px solid #7a6330',
                          borderRadius: 6,
                          fontFamily: 'Georgia, serif',
                          fontWeight: 700,
                          fontSize: 14,
                          color: '#2a2010',
                          cursor: 'pointer',
                          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                        }}
                      >Отмена</button>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        );
      })()}

      {radialBuilding && (
        <BuildingRadialMenu
          type={radialBuilding.type}
          level={radialBuilding.level}
          x={radialBuilding.x}
          y={radialBuilding.y}
          onClose={() => setRadialBuilding(null)}
          onUpgrade={() => {
            const t = radialBuilding.type;
            const bid = radialBuilding.buildingId;
            setRadialBuilding(null);
            setUpgradeModalType(t);
            setUpgradeModalBuildingId(bid);
          }}
          onEnter={() => {
            const t = radialBuilding.type;
            const bid = radialBuilding.buildingId;
            setRadialBuilding(null);
            setEnterModalType(t);
            setEnterModalBuildingId(bid);
          }}
          onDemolish={() => {
            const t = radialBuilding.type;
            const bid = radialBuilding.buildingId;
            setRadialBuilding(null);
            handleDemolish(t, bid);
          }}
        />
      )}

      {upgradeModalType && (() => {
        const type = upgradeModalType;
        const info = BUILDING_NAMES[type];
        const b = upgradeModalBuildingId ? buildings.find(x => x.id === upgradeModalBuildingId) : buildings.find(x => x.type === type);
        const level = b?.level ?? 1;
        const nextLevel = level + 1;
        const mult = level === 0 ? 1 : level * 0.8;
        const costEntries = Object.entries(info.cost).map(([res, val]) => [res, Math.floor(val * mult)] as [string, number]);
        const canAfford = costEntries.every(([res, val]) => (city as any)[res] >= val);
        const curOut = getBuildingOutputText(type, level);
        const nextOut = getBuildingOutputText(type, nextLevel);
        const buildTimeSec = 15 + level * 15;
        const buildTimeStr = formatTime(buildTimeSec * 1000);

        return (
          <div onClick={() => { setUpgradeModalType(null); setUpgradeModalBuildingId(null); setError(''); }} style={{ position: 'fixed', inset: 0, zIndex: 1300, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(560px, 94vw)', background: '#d8cfc0', border: '6px solid #a8894a', borderRadius: 6, boxShadow: 'inset 0 0 0 2px #6b5426, 0 20px 60px rgba(0,0,0,0.9)', padding: '18px 22px', color: '#2a2010', fontFamily: 'Georgia, "Times New Roman", serif' }}>
              <div style={{ fontSize: 20, fontWeight: 700, textAlign: 'center', marginBottom: 8 }}>
                {info.name} [{level} ур]
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                <BuildingVisual type={type} size={112} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginBottom: 10 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 14, marginBottom: 6 }}>Уровень {level}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#1f7a1f', textDecoration: 'underline' }}>{curOut}</div>
                </div>
                <div style={{ fontSize: 34, color: '#b8860b', fontWeight: 900, lineHeight: 1 }}>➡</div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 14, marginBottom: 6 }}>Уровень {nextLevel}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#1f7a1f', textDecoration: 'underline' }}>{nextOut}</div>
                </div>
              </div>

              <div style={{ textAlign: 'center', fontSize: 15, marginBottom: 8 }}>Необходимо</div>
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 12 }}>
                {costEntries.map(([res, val]) => {
                  const have = (city as any)[res] ?? 0;
                  const enough = have >= val;
                  return (
                    <div key={res} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <img src={RESOURCE_ICONS[res] || iconGold} alt={res} draggable={false} style={{ width: 26, height: 26, objectFit: 'contain' }} />
                      <span style={{ fontSize: 16, fontWeight: 700, color: enough ? '#1f7a1f' : '#c62828' }}>{val}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ textAlign: 'center', marginBottom: 14 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 16, fontWeight: 700, color: '#b86b00', textDecoration: 'underline' }}>
                  <span>⏳</span> {buildTimeStr}
                </span>
              </div>

              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Ученые</div>
                <div style={{ position: 'relative', height: 12, background: '#c9bfa8', border: '1px solid #8a7a52' }}>
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(90deg, #e0d6b8, #f5efdc)' }} />
                  <div style={{ position: 'absolute', right: -6, top: -3, width: 16, height: 16, background: '#8a1a1a', border: '2px solid #e8c547', transform: 'rotate(45deg)' }} />
                </div>
                <div style={{ textAlign: 'center', fontSize: 13, marginTop: 4 }}>60 / 60</div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Строители</div>
                <div style={{ position: 'relative', height: 12, background: '#c9bfa8', border: '1px solid #8a7a52' }}>
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(90deg, #e0d6b8, #f5efdc)' }} />
                  <div style={{ position: 'absolute', right: -6, top: -3, width: 16, height: 16, background: '#8a1a1a', border: '2px solid #e8c547', transform: 'rotate(45deg)' }} />
                </div>
                <div style={{ textAlign: 'center', fontSize: 13, marginTop: 4 }}>800 / 800</div>
              </div>

              {error && <div style={{ color: '#c62828', textAlign: 'center', fontSize: 13, marginBottom: 8 }}>{error}</div>}

              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <button
                  disabled={loading || !canAfford}
                  onClick={async () => { await handleUpgrade(type, upgradeModalBuildingId ?? undefined); setUpgradeModalType(null); setUpgradeModalBuildingId(null); }}
                  style={{
                    padding: '9px 22px',
                    background: canAfford ? 'linear-gradient(180deg, #f3e7b8, #c9a227)' : '#b8b0a0',
                    border: '2px solid #7a6330',
                    borderRadius: 6,
                    fontFamily: 'Georgia, serif',
                    fontWeight: 700,
                    fontSize: 14,
                    color: canAfford ? '#2a2010' : '#6a6050',
                    cursor: (loading || !canAfford) ? 'not-allowed' : 'pointer',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                  }}
                >Улучшить</button>
                <button
                  disabled={loading || !canAfford}
                  onClick={async () => { await handleUpgrade(type, upgradeModalBuildingId ?? undefined); setUpgradeModalType(null); setUpgradeModalBuildingId(null); }}
                  style={{
                    padding: '9px 22px',
                    background: 'linear-gradient(180deg, #f3e7b8, #c9a227)',
                    border: '2px solid #7a6330',
                    borderRadius: 6,
                    fontFamily: 'Georgia, serif',
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#2a2010',
                    cursor: (loading || !canAfford) ? 'not-allowed' : 'pointer',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                  }}
                >В очередь</button>
                <button
                  onClick={() => { setUpgradeModalType(null); setUpgradeModalBuildingId(null); setError(''); }}
                  style={{
                    padding: '9px 22px',
                    background: 'linear-gradient(180deg, #f3e7b8, #c9a227)',
                    border: '2px solid #7a6330',
                    borderRadius: 6,
                    fontFamily: 'Georgia, serif',
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#2a2010',
                    cursor: 'pointer',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                  }}
                >Отмена</button>
              </div>
            </div>
          </div>
        );
      })()}

      {enterModalType && (() => {
        const type = enterModalType;
        const info = BUILDING_NAMES[type];
        const b = enterModalBuildingId ? buildings.find(x => x.id === enterModalBuildingId) : buildings.find(x => x.type === type);
        const level = b?.level ?? 1;

        return (
          <div onClick={() => { setEnterModalType(null); setEnterModalBuildingId(null); }} style={{ position: 'fixed', inset: 0, zIndex: 1300, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(640px, 95vw)', maxHeight: '92vh', overflowY: 'auto', background: '#ded6c6', border: '6px solid #a8894a', borderRadius: 6, boxShadow: 'inset 0 0 0 2px #6b5426, 0 20px 60px rgba(0,0,0,0.9)', padding: '14px 18px', color: '#2a2010', fontFamily: 'Georgia, "Times New Roman", serif', position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', marginBottom: 6 }}>
                <div style={{ fontSize: 19, fontWeight: 700 }}>{info.name} [{level} ур]</div>
                <button
                  onClick={() => { setEnterModalType(null); setEnterModalBuildingId(null); }}
                  style={{ position: 'absolute', right: 0, top: 0, width: 28, height: 28, borderRadius: '50%', border: '2px solid #c9a227', background: 'radial-gradient(circle at 35% 30%, #3a2e1a, #120c05)', color: '#ffe07a', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}
                >✕</button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                <BuildingVisual type={type} size={140} />
              </div>

              <div style={{ background: '#e8e1d2', border: '2px solid #8a7a52', borderRadius: 6, padding: 12, marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{info.desc}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#1f7a1f' }}>Доход: {getBuildingOutputText(type, level)}</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '120px repeat(5, 1fr)', gap: 4, fontSize: 11, alignItems: 'center', marginBottom: 8 }}>
                  <div />
                  <div style={{ textAlign: 'center' }}><img src={iconGold} alt="З" style={{ width: 20, height: 20 }} /></div>
                  <div style={{ textAlign: 'center' }}><img src={iconWood} alt="Д" style={{ width: 20, height: 20 }} /></div>
                  <div style={{ textAlign: 'center' }}><img src={iconStone} alt="К" style={{ width: 20, height: 20 }} /></div>
                  <div style={{ textAlign: 'center' }}><img src={iconFood} alt="Е" style={{ width: 20, height: 20 }} /></div>
                  <div style={{ textAlign: 'center' }}><img src={iconSteel} alt="С" style={{ width: 20, height: 20 }} /></div>

                  <div>Добыча в час</div>
                  <div style={{ textAlign: 'center', color: '#1f7a1f', fontWeight: 700 }}>{city.gold > 0 ? '+' : ''}{Math.floor(city.gold)}</div>
                  <div style={{ textAlign: 'center', color: '#1f7a1f', fontWeight: 700 }}>{Math.floor(city.wood)}</div>
                  <div style={{ textAlign: 'center', color: '#1f7a1f', fontWeight: 700 }}>{Math.floor(city.stone)}</div>
                  <div style={{ textAlign: 'center', color: '#1f7a1f', fontWeight: 700 }}>{Math.floor(city.food)}</div>
                  <div style={{ textAlign: 'center', color: '#1f7a1f', fontWeight: 700 }}>{Math.floor(city.steel || 0)}</div>

                  <div>Вместимость складов</div>
                  <div style={{ textAlign: 'center', fontWeight: 700 }}>{storageLimit}</div>
                  <div style={{ textAlign: 'center', fontWeight: 700 }}>{storageLimit}</div>
                  <div style={{ textAlign: 'center', fontWeight: 700 }}>{storageLimit}</div>
                  <div style={{ textAlign: 'center', fontWeight: 700 }}>{foodLimit}</div>
                  <div style={{ textAlign: 'center', fontWeight: 700 }}>{steelLimit}</div>

                  <div>Сейчас на складе</div>
                  <div style={{ textAlign: 'center' }}>{Math.floor(city.gold)}</div>
                  <div style={{ textAlign: 'center' }}>{Math.floor(city.wood)}</div>
                  <div style={{ textAlign: 'center' }}>{Math.floor(city.stone)}</div>
                  <div style={{ textAlign: 'center' }}>{Math.floor(city.food)}</div>
                  <div style={{ textAlign: 'center' }}>{Math.floor(city.steel || 0)}</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="#b8860b" stroke="#7a6330" strokeWidth="3" />
                    <path d="M60 60 L60 8 A52 52 0 0 1 112 60 Z" fill="#d9a441" />
                    <path d="M60 60 L112 60 A52 52 0 0 1 60 112 Z" fill="#8b3a2b" />
                    <path d="M60 60 L60 112 A52 52 0 0 1 8 60 Z" fill="#9a6b3a" />
                    <path d="M60 60 L8 60 A52 52 0 0 1 60 8 Z" fill="#c97a3a" />
                    <circle cx="60" cy="60" r="6" fill="#e8c547" stroke="#6b4f14" strokeWidth="2" />
                  </svg>
                </div>

                <div style={{ textAlign: 'center', fontSize: 12 }}>
                  Объем складов: {Math.floor(city.gold + city.wood + city.stone + city.food + (city.steel || 0))} / {storageLimit * 3 + foodLimit + steelLimit}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 10 }}>
                <div style={{ background: '#e8e1d2', border: '2px solid #8a7a52', borderRadius: 6, padding: 8, fontSize: 12 }}>
                  <div>Прирост в час: <b style={{ color: '#1f7a1f' }}>+{city.population}</b></div>
                  <div>Жилых мест: <b>{city.population} / {city.max_population}</b></div>
                </div>
                <div style={{ background: '#e8e1d2', border: '2px solid #8a7a52', borderRadius: 6, padding: 8, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <span>⚔</span>
                  <b style={{ color: '#1f7a1f' }}>{totalArmy}</b>
                  <span>/</span>
                  <b style={{ color: '#c62828' }}>{city.max_population}</b>
                </div>
                <div style={{ background: '#e8e1d2', border: '2px solid #8a7a52', borderRadius: 6, padding: 8, fontSize: 12, textAlign: 'center' }}>
                  <div>Защита города</div>
                  <b>{BUILDING_NAMES[type].name}</b>
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={() => { setEnterModalType(null); setEnterModalBuildingId(null); }}
                  style={{
                    padding: '9px 36px',
                    background: 'linear-gradient(180deg, #f3e7b8, #c9a227)',
                    border: '2px solid #7a6330',
                    borderRadius: 6,
                    fontFamily: 'Georgia, serif',
                    fontWeight: 700,
                    fontSize: 15,
                    color: '#2a2010',
                    cursor: 'pointer',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                  }}
                >OK</button>
              </div>
            </div>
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
              <button onClick={() => { handleUpgrade(selectedBuilding, b.id); }} disabled={loading} style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14, marginBottom: 8 }}>УЛУЧШИТЬ</button>
              {!isTownhall && (
                <button onClick={() => { handleDemolish(selectedBuilding, b.id); }} disabled={loading} style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(180deg, #b84a3a, #7a2a20)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14, marginBottom: 8 }}>СНЕСТИ</button>
              )}
              <button onClick={() => setSelectedBuilding(null)} style={{ width: '100%', padding: '8px 0', background: 'transparent', color: '#a89878', border: '1px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontSize: 13, cursor: 'pointer' }}>Закрыть</button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
