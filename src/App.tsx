import { useState, useEffect } from 'react';

// ============ ТИПЫ ============
type Resources = { gold: number; wood: number; stone: number; food: number; science: number; };
type BuildingKey = 'townhall' | 'sawmill' | 'quarry' | 'farm' | 'goldmine' | 'barracks' | 'warehouse' | 'alchemist';
type BuildingDef = { name: string; icon: string; maxLevel: number; cost: Partial<Resources>; prod?: Partial<Resources>; desc: string; x: number; y: number; size: number; };
type UnitKey = 'warrior' | 'archer' | 'cavalry';
type UnitDef = { name: string; icon: string; cost: Partial<Resources>; atk: number; def: number; hp: number; };
type RaceKey = 'human' | 'elf' | 'demon' | 'darkelf';
type RaceDef = { name: string; bonus: string; goldMult: number; woodMult: number; stoneMult: number; foodMult: number; };
type MapCell = { x: number; y: number; type: 'empty' | 'city' | 'resource' | 'enemy' | 'neutral'; name?: string; };

// ============ ДАННЫЕ ============
const RACES: Record<RaceKey, RaceDef> = {
  human:   { name: 'Люди',         bonus: 'Золото +20%',  goldMult: 1.2, woodMult: 1.0, stoneMult: 1.0, foodMult: 1.0 },
  elf:     { name: 'Эльфы',        bonus: 'Дерево +20%',  goldMult: 1.0, woodMult: 1.2, stoneMult: 1.0, foodMult: 1.0 },
  demon:   { name: 'Демоны',       bonus: 'Камень +20%',  goldMult: 1.0, woodMult: 1.0, stoneMult: 1.2, foodMult: 1.0 },
  darkelf: { name: 'Тёмные эльфы', bonus: 'Еда +20%',     goldMult: 1.0, woodMult: 1.0, stoneMult: 1.0, foodMult: 1.2 },
};

const BUILDINGS: Record<BuildingKey, BuildingDef> = {
  townhall:  { name: 'Ратуша',          icon: '🏛', maxLevel: 5, cost: { wood: 100, stone: 80, gold: 50 }, desc: 'Увеличивает лимит построек', x: 50, y: 38, size: 200 },
  sawmill:   { name: 'Лесопилка',       icon: '🪵', maxLevel: 5, cost: { wood: 60, stone: 40 }, prod: { wood: 8 }, desc: '+8 дерева/тик', x: 20, y: 68, size: 160 },
  quarry:    { name: 'Карьер',           icon: '🪨', maxLevel: 5, cost: { wood: 60, stone: 40 }, prod: { stone: 6 }, desc: '+6 камня/тик', x: 30, y: 86, size: 160 },
  farm:      { name: 'Ферма',           icon: '🌾', maxLevel: 5, cost: { wood: 50, stone: 30 }, prod: { food: 10 }, desc: '+10 еды/тик', x: 70, y: 82, size: 170 },
  goldmine:  { name: 'Золотая шахта',   icon: '🪙', maxLevel: 5, cost: { wood: 80, stone: 60 }, prod: { gold: 6 }, desc: '+6 золота/тик', x: 80, y: 58, size: 160 },
  barracks:  { name: 'Казарма',         icon: '⚔', maxLevel: 5, cost: { wood: 120, stone: 100, gold: 80 }, desc: 'Позволяет нанимать войска', x: 65, y: 30, size: 170 },
  warehouse: { name: 'Склад',           icon: '📦', maxLevel: 5, cost: { wood: 70, stone: 50 }, desc: 'Увеличивает лимит хранения', x: 35, y: 40, size: 150 },
  alchemist: { name: 'Лаборатория',     icon: '🔬', maxLevel: 5, cost: { wood: 100, stone: 80, gold: 60 }, prod: { science: 4 }, desc: '+4 науки/тик', x: 52, y: 62, size: 160 },
};

const UNITS: Record<UnitKey, UnitDef> = {
  warrior: { name: 'Воин',     icon: '🗡', cost: { gold: 30, food: 20 }, atk: 10, def: 5, hp: 30 },
  archer:  { name: 'Лучник',   icon: '🏹', cost: { gold: 40, food: 25 }, atk: 14, def: 3, hp: 22 },
  cavalry: { name: 'Кавалерия', icon: '🐎', cost: { gold: 60, food: 40 }, atk: 18, def: 8, hp: 45 },
};

// ============ SVG-СПРАЙТЫ ЗДАНИЙ ============
function BuildingSprite({ type, size }: { type: BuildingKey; size: number }) {
  const vb = '0 0 100 100';
  if (type === 'townhall') return (
    <svg width={size} height={size} viewBox={vb}>
      <rect x="20" y="45" width="60" height="45" fill="#c8b89a" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="20,45 50,15 80,45" fill="#4a7fb8" stroke="#2a4a6a" strokeWidth="2" />
      <rect x="30" y="30" width="10" height="25" fill="#d8c8aa" stroke="#5a3a1a" strokeWidth="1.5" />
      <polygon points="30,30 35,15 40,30" fill="#4a7fb8" stroke="#2a4a6a" strokeWidth="1.5" />
      <rect x="60" y="30" width="10" height="25" fill="#d8c8aa" stroke="#5a3a1a" strokeWidth="1.5" />
      <polygon points="60,30 65,15 70,30" fill="#4a7fb8" stroke="#2a4a6a" strokeWidth="1.5" />
      <rect x="38" y="55" width="10" height="14" fill="#e8c547" stroke="#8a6d1a" strokeWidth="1.5" />
      <rect x="52" y="55" width="10" height="14" fill="#e8c547" stroke="#8a6d1a" strokeWidth="1.5" />
      <rect x="44" y="70" width="12" height="20" fill="#5a3a1a" />
      <line x1="50" y1="15" x2="50" y2="5" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="50,5 60,8 50,12" fill="#b84a3a" />
    </svg>
  );
  if (type === 'sawmill') return (
    <svg width={size} height={size} viewBox={vb}>
      <rect x="15" y="45" width="45" height="40" fill="#8b5a2b" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="15,45 37,20 60,45" fill="#b84a3a" stroke="#5a3a1a" strokeWidth="2" />
      <rect x="30" y="55" width="10" height="12" fill="#e8c547" stroke="#8a6d1a" strokeWidth="1.5" />
      <circle cx="72" cy="60" r="14" fill="#c89b6a" stroke="#5a3a1a" strokeWidth="2" />
      <circle cx="72" cy="60" r="4" fill="#5a3a1a" />
      <rect x="20" y="65" width="25" height="15" fill="#c89b6a" stroke="#5a3a1a" strokeWidth="1.5" />
    </svg>
  );
  if (type === 'quarry') return (
    <svg width={size} height={size} viewBox={vb}>
      <polygon points="10,85 10,55 30,40 45,55 60,40 80,55 90,85" fill="#9a9a9a" stroke="#5a5a5a" strokeWidth="2" />
      <polygon points="25,85 25,65 45,50 65,65 65,85" fill="#b8b8b8" stroke="#5a5a5a" strokeWidth="1.5" />
      <rect x="35" y="70" width="15" height="15" fill="#d8d8d8" stroke="#5a5a5a" strokeWidth="1.5" />
      <line x1="15" y1="45" x2="35" y2="45" stroke="#8a6d1a" strokeWidth="2" />
      <circle cx="35" cy="45" r="4" fill="#e8c547" />
      <line x1="65" y1="55" x2="70" y2="45" stroke="#8a6d1a" strokeWidth="2" />
    </svg>
  );
  if (type === 'farm') return (
    <svg width={size} height={size} viewBox={vb}>
      <rect x="15" y="50" width="45" height="35" fill="#d8c8aa" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="15,50 37,25 60,50" fill="#6ba368" stroke="#3f6b3a" strokeWidth="2" />
      <rect x="33" y="65" width="10" height="20" fill="#5a3a1a" />
      <circle cx="75" cy="70" r="8" fill="#d9a441" stroke="#8a6d1a" strokeWidth="1.5" />
      <line x1="75" y1="78" x2="75" y2="85" stroke="#8a6d1a" strokeWidth="1.5" />
      <line x1="20" y1="70" x2="25" y2="85" stroke="#6ba368" strokeWidth="2" />
      <line x1="30" y1="70" x2="30" y2="85" stroke="#6ba368" strokeWidth="2" />
      <line x1="40" y1="70" x2="35" y2="85" stroke="#6ba368" strokeWidth="2" />
    </svg>
  );
  if (type === 'goldmine') return (
    <svg width={size} height={size} viewBox={vb}>
      <polygon points="10,85 10,55 30,40 50,50 50,85" fill="#7a7a7a" stroke="#4a4a4a" strokeWidth="2" />
      <circle cx="30" cy="70" r="10" fill="#e8c547" stroke="#8a6d1a" strokeWidth="1.5" />
      <circle cx="30" cy="70" r="4" fill="#f5d76e" />
      <rect x="55" y="50" width="25" height="35" fill="#8b5a2b" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="55,50 67,35 80,50" fill="#4a7fb8" stroke="#2a4a6a" strokeWidth="2" />
      <rect x="65" y="60" width="6" height="8" fill="#e8c547" />
      <line x1="20" y1="55" x2="30" y2="50" stroke="#4a4a4a" strokeWidth="1.5" />
      <line x1="30" y1="50" x2="40" y2="55" stroke="#4a4a4a" strokeWidth="1.5" />
    </svg>
  );
  if (type === 'barracks') return (
    <svg width={size} height={size} viewBox={vb}>
      <rect x="15" y="45" width="60" height="40" fill="#b8a888" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="15,45 45,15 75,45" fill="#4a7fb8" stroke="#2a4a6a" strokeWidth="2" />
      <rect x="30" y="55" width="10" height="15" fill="#e8c547" stroke="#8a6d1a" strokeWidth="1.5" />
      <rect x="50" y="55" width="10" height="15" fill="#e8c547" stroke="#8a6d1a" strokeWidth="1.5" />
      <rect x="40" y="65" width="12" height="20" fill="#5a3a1a" />
      <line x1="60" y1="30" x2="60" y2="15" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="60,15 72,18 60,22" fill="#b84a3a" />
      <circle cx="45" cy="58" r="3" fill="#e8c547" />
    </svg>
  );
  if (type === 'warehouse') return (
    <svg width={size} height={size} viewBox={vb}>
      <rect x="10" y="45" width="60" height="40" fill="#8b5a2b" stroke="#5a3a1a" strokeWidth="2" />
      <polygon points="10,45 40,20 70,45" fill="#c89b6a" stroke="#5a3a1a" strokeWidth="2" />
      <rect x="20" y="60" width="15" height="20" fill="#c89b6a" stroke="#5a3a1a" strokeWidth="1.5" />
      <rect x="40" y="60" width="15" height="20" fill="#c89b6a" stroke="#5a3a1a" strokeWidth="1.5" />
      <line x1="20" y1="68" x2="35" y2="68" stroke="#5a3a1a" strokeWidth="1" />
      <line x1="40" y1="68" x2="55" y2="68" stroke="#5a3a1a" strokeWidth="1" />
      <line x1="75" y1="55" x2="85" y2="45" stroke="#5a3a1a" strokeWidth="2" />
      <line x1="80" y1="55" x2="90" y2="45" stroke="#5a3a1a" strokeWidth="2" />
    </svg>
  );
  if (type === 'alchemist') return (
    <svg width={size} height={size} viewBox={vb}>
      <rect x="20" y="40" width="50" height="45" fill="#9a8ab8" stroke="#4a3a6a" strokeWidth="2" />
      <polygon points="20,40 45,15 70,40" fill="#6a4a9a" stroke="#3a2a6a" strokeWidth="2" />
      <rect x="35" y="55" width="20" height="20" fill="#6ba368" stroke="#3f6b3a" strokeWidth="1.5" />
      <circle cx="45" cy="65" r="6" fill="#b8e888" />
      <rect x="55" y="20" width="6" height="15" fill="#8a8a8a" />
      <line x1="58" y1="15" x2="58" y2="10" stroke="#8a8a8a" strokeWidth="2" />
      <circle cx="58" cy="8" r="4" fill="#d8d8d8" />
      <rect x="30" y="70" width="10" height="15" fill="#5a3a1a" />
    </svg>
  );
  return null;
}

// ============ ИКОНКИ РЕСУРСОВ ============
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

// ============ ЗАСТАВКА ============
function SplashScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999 }}>
      <img src="/scenario-inspired-by-videogame.jpg" alt="Королевство" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.85) 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)', padding: '10px 32px', borderRadius: 40, background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #e8c547', boxShadow: '0 0 30px rgba(232,197,71,0.5)', textAlign: 'center', backdropFilter: 'blur(4px)' }}>
        <div style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em', color: '#e8c547', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>Мир королевств</div>
        <div style={{ marginTop: 2, fontSize: 10, letterSpacing: '0.35em', color: '#b8a888' }}>ЛЕГЕНДА НАЧИНАЕТСЯ ЗДЕСЬ</div>
      </div>
      <div style={{ position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <button onClick={onEnter} style={{ padding: '14px 44px', fontSize: 16, letterSpacing: '0.12em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, cursor: 'pointer', boxShadow: '0 6px 30px rgba(232,197,71,0.6)' }}>⚔ ВОЙТИ В КОРОЛЕВСТВО ⚔</button>
        <div style={{ fontSize: 11, letterSpacing: '0.3em', color: '#c8b898', textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}>ВОЕННО-ЭКОНОМИЧЕСКАЯ ОНЛАЙН СТРАТЕГИЯ</div>
      </div>
    </div>
  );
}

// ============ ФОРМА ВХОДА ============
function LoginScreen({ onLogin }: { onLogin: (name: string, race: RaceKey) => void }) {
  const [name, setName] = useState('');
  const [race, setRace] = useState<RaceKey>('human');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onLogin(name.trim(), race);
  };
  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999, padding: 20 }}>
      <img src="/scenario-inspired-by-videogame.jpg" alt="Королевство" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(3px) brightness(0.6)' }} />
      <form onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 10, width: 'min(460px, 92vw)', background: 'linear-gradient(180deg, rgba(40,30,18,0.95), rgba(20,14,8,0.98))', border: '3px solid #c9a227', borderRadius: 14, padding: '24px 22px', boxShadow: '0 20px 60px rgba(0,0,0,0.85), 0 0 40px rgba(232,197,71,0.25)', display: 'flex', flexDirection: 'column', gap: 12, maxHeight: '92vh', overflowY: 'auto' }}>
        <div style={{ textAlign: 'center', fontSize: 20, color: '#e8c547', letterSpacing: '0.08em', fontWeight: 700 }}>Вход в королевство</div>
        <div style={{ textAlign: 'center', fontSize: 10, letterSpacing: '0.3em', color: '#b8a888', marginBottom: 4 }}>ВЛАДЫКА, ПРЕДСТАВЬТЕСЬ</div>
        <label style={{ fontSize: 13, color: '#c8b898' }}>Имя правителя
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Владыка новых земель" autoFocus style={{ width: '100%', marginTop: 4, padding: '10px 12px', background: '#1a1410', border: '1px solid #4a3a26', borderRadius: 6, color: '#f0e6d2', fontSize: 15, fontFamily: 'Georgia, serif', outline: 'none' }} />
        </label>
        <label style={{ fontSize: 13, color: '#c8b898' }}>Пароль
          <input type="password" placeholder="••••••" style={{ width: '100%', marginTop: 4, padding: '10px 12px', background: '#1a1410', border: '1px solid #4a3a26', borderRadius: 6, color: '#f0e6d2', fontSize: 15, fontFamily: 'Georgia, serif', outline: 'none' }} />
        </label>
        <div style={{ fontSize: 13, color: '#c8b898', marginTop: 4 }}>Раса
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginTop: 6 }}>
            {(Object.keys(RACES) as RaceKey[]).map(rk => (
              <button key={rk} type="button" onClick={() => setRace(rk)} style={{ padding: '10px 8px', background: race === rk ? 'linear-gradient(180deg, #f5d76e, #b8860b)' : '#1a1410', color: race === rk ? '#1a1410' : '#e0d0b0', border: race === rk ? '2px solid #c9a227' : '1px solid #4a3a26', borderRadius: 8, cursor: 'pointer', fontFamily: 'Georgia, serif', fontSize: 12, fontWeight: race === rk ? 700 : 400, textAlign: 'center' }}>
                <div>{RACES[rk].name}</div>
                <div style={{ fontSize: 10, opacity: 0.8 }}>{RACES[rk].bonus}</div>
              </button>
            ))}
          </div>
        </div>
        <button type="submit" style={{ marginTop: 4, padding: '12px 0', fontSize: 15, letterSpacing: '0.12em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, cursor: 'pointer', boxShadow: '0 6px 24px rgba(232,197,71,0.5)' }}>⚔ ВОЙТИ ⚔</button>
        <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878', marginTop: 2 }}>Нет аккаунта?{' '}<span style={{ color: '#e8c547', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => alert('Регистрация скоро появится!')}>Зарегистрироваться</span></div>
      </form>
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ============
export default function App() {
  const [stage, setStage] = useState<'splash' | 'login' | 'game'>('splash');
  const [rulerName, setRulerName] = useState('Владыка новых земель');
  const [race, setRace] = useState<RaceKey>('human');
  const [view, setView] = useState<'city' | 'map' | 'army'>('city');

  const [resources, setResources] = useState<Resources>({ gold: 300, wood: 400, stone: 300, food: 300, science: 0 });
  const [population, setPopulation] = useState(10);
  const [maxPopulation, setMaxPopulation] = useState(50);
  const [storageLimit, setStorageLimit] = useState(2000);
  const [cityLevel, setCityLevel] = useState(1);

  const [levels, setLevels] = useState<Record<BuildingKey, number>>({
    townhall: 1, sawmill: 1, quarry: 1, farm: 1,
    goldmine: 1, barracks: 0, warehouse: 0, alchemist: 0,
  });

  const [mapCells] = useState<MapCell[]>(() => {
    const cells: MapCell[] = [];
    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 10; x++) {
        let type: MapCell['type'] = 'empty';
        let name: string | undefined;
        if (x === 5 && y === 5) { type = 'city'; name = 'Эльдорас'; }
        else if (Math.random() < 0.12) { type = 'resource'; name = 'Ресурсы'; }
        else if (Math.random() < 0.06) { type = 'enemy'; name = 'Враг'; }
        else if (Math.random() < 0.04) { type = 'neutral'; name = 'Нейтрал'; }
        cells.push({ x, y, type, name });
      }
    }
    return cells;
  });

  const [army, setArmy] = useState<Record<UnitKey, number>>({ warrior: 0, archer: 0, cavalry: 0 });
  const [log, setLog] = useState<string[]>([]);
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingKey | null>(null);
  const [battleReport, setBattleReport] = useState<string | null>(null);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLog(prev => [`[${time}] ${msg}`, ...prev].slice(0, 30));
  };

  useEffect(() => {
    if (stage !== 'game') return;
    const interval = setInterval(() => {
      const raceDef = RACES[race];
      const prod = { gold: 0, wood: 0, stone: 0, food: 0, science: 0 };
      (Object.keys(levels) as BuildingKey[]).forEach(key => {
        const lvl = levels[key];
        if (lvl <= 0) return;
        const def = BUILDINGS[key];
        if (def.prod) {
          for (const [res, val] of Object.entries(def.prod)) {
            prod[res as keyof Resources] += (val as number) * lvl;
          }
        }
      });
      prod.gold = Math.floor(prod.gold * raceDef.goldMult);
      prod.wood = Math.floor(prod.wood * raceDef.woodMult);
      prod.stone = Math.floor(prod.stone * raceDef.stoneMult);
      prod.food = Math.floor(prod.food * raceDef.foodMult);
      setResources(prev => ({
        gold: Math.min(prev.gold + prod.gold, storageLimit),
        wood: Math.min(prev.wood + prod.wood, storageLimit),
        stone: Math.min(prev.stone + prod.stone, storageLimit),
        food: Math.min(prev.food + prod.food, storageLimit),
        science: Math.min(prev.science + prod.science, storageLimit),
      }));
      setPopulation(prev => Math.min(prev + 1, maxPopulation));
    }, 3000);
    return () => clearInterval(interval);
  }, [stage, levels, race, storageLimit, maxPopulation]);

  const canPay = (cost: Partial<Resources>) => {
    for (const [res, val] of Object.entries(cost)) {
      if ((resources[res as keyof Resources] ?? 0) < (val as number)) return false;
    }
    return true;
  };

  const pay = (cost: Partial<Resources>) => {
    setResources(prev => {
      const next = { ...prev };
      for (const [res, val] of Object.entries(cost)) {
        next[res as keyof Resources] -= (val as number);
      }
      return next;
    });
  };

  const upgradeBuilding = (key: BuildingKey) => {
    const def = BUILDINGS[key];
    const currentLvl = levels[key];
    if (currentLvl >= def.maxLevel) { addLog(`${def.name}: максимальный уровень`); return; }
    const cost: Partial<Resources> = {};
    for (const [res, val] of Object.entries(def.cost)) {
      cost[res as keyof Resources] = Math.floor((val as number) * (currentLvl === 0 ? 1 : currentLvl * 0.8));
    }
    if (!canPay(cost)) { addLog(`Не хватает ресурсов для ${def.name}`); return; }
    pay(cost);
    setLevels(prev => ({ ...prev, [key]: currentLvl + 1 }));
    if (key === 'townhall') {
      setCityLevel(currentLvl + 1);
      setMaxPopulation(50 + (currentLvl + 1) * 30);
      setStorageLimit(2000 + (currentLvl + 1) * 1000);
    }
    addLog(currentLvl === 0 ? `Построено: ${def.name}` : `${def.name} улучшен до ур. ${currentLvl + 1}`);
  };

  const recruit = (unit: UnitKey) => {
    if (levels.barracks <= 0) { addLog('Нужна Казарма'); return; }
    const def = UNITS[unit];
    if (population < 2) { addLog('Недостаточно населения'); return; }
    if (!canPay(def.cost)) { addLog(`Не хватает ресурсов для ${def.name}`); return; }
    pay(def.cost);
    setPopulation(p => p - 2);
    setArmy(prev => ({ ...prev, [unit]: prev[unit] + 1 }));
    addLog(`Нанят: ${def.name}`);
  };

  const attackEnemy = () => {
    const total = army.warrior + army.archer + army.cavalry;
    if (total < 3) { addLog('Нужно хотя бы 3 юнита для атаки'); return; }
    const enemyArmy: Record<UnitKey, number> = {
      warrior: Math.floor(Math.random() * 5) + 2,
      archer: Math.floor(Math.random() * 3) + 1,
      cavalry: Math.floor(Math.random() * 2),
    };
    let atk = { ...army };
    let def = { ...enemyArmy };
    let rounds = 0;
    while (rounds < 20) {
      rounds++;
      let atkP = 0, defP = 0, atkH = 0, defH = 0;
      (Object.keys(atk) as UnitKey[]).forEach(k => { atkP += UNITS[k].atk * atk[k]; atkH += UNITS[k].hp * atk[k]; });
      (Object.keys(def) as UnitKey[]).forEach(k => { defP += UNITS[k].atk * def[k]; defH += UNITS[k].hp * def[k]; });
      if (atkH <= 0 || defH <= 0) break;
      const dmgToDef = Math.floor(atkP * 0.7);
      const dmgToAtk = Math.floor(defP * 0.7);
      const applyDmg = (a: Record<UnitKey, number>, dmg: number) => {
        let rem = dmg;
        (Object.keys(a) as UnitKey[]).sort((x, y) => a[y] - a[x]).forEach(k => {
          if (rem <= 0) return;
          const hp = UNITS[k].hp;
          const totalHp = a[k] * hp;
          if (rem >= totalHp) { rem -= totalHp; a[k] = 0; }
          else { a[k] = Math.max(0, a[k] - Math.floor(rem / hp)); rem = 0; }
        });
      };
      applyDmg(def, dmgToDef);
      applyDmg(atk, dmgToAtk);
    }
    const atkAlive = atk.warrior + atk.archer + atk.cavalry;
    const defAlive = def.warrior + def.archer + def.cavalry;
    const win = atkAlive > defAlive;
    setArmy(atk);
    if (win) {
      const rewardGold = 80 + cityLevel * 30;
      const rewardWood = 50 + cityLevel * 20;
      setResources(prev => ({
        ...prev,
        gold: Math.min(prev.gold + rewardGold, storageLimit),
        wood: Math.min(prev.wood + rewardWood, storageLimit),
      }));
      addLog(`🏆 Победа! +${rewardGold} золота, +${rewardWood} дерева`);
    } else {
      addLog('💀 Поражение! Войска отступили.');
    }
    setBattleReport(`${win ? '🏆 ПОБЕДА!' : '💀 ПОРАЖЕНИЕ'}\n\nРаундов: ${rounds}\nОсталось войск: воинов ${atk.warrior}, лучников ${atk.archer}, кавалерии ${atk.cavalry}`);
  };

  if (stage === 'splash') return <SplashScreen onEnter={() => setStage('login')} />;
  if (stage === 'login') {
    return <LoginScreen onLogin={(name, r) => {
      setRulerName(name);
      setRace(r);
      setStage('game');
      addLog(`Добро пожаловать, ${name}! Раса: ${RACES[r].name}`);
    }} />;
  }

  // ============ ОСНОВНАЯ ИГРА ============
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', fontFamily: 'Georgia, "Times New Roman", serif', color: '#f0e6d2', background: '#120d08' }}>
      <img src="/city.jpg" alt="Город" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: view === 'city' ? 'brightness(0.85)' : 'blur(6px) brightness(0.4)', transition: 'filter 0.3s ease' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0.75) 100%)', pointerEvents: 'none' }} />

      {/* Верхняя панель */}
      <div style={{ position: 'relative', zIndex: 5, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px', gap: 10, background: 'linear-gradient(180deg, rgba(20,14,8,0.95), rgba(20,14,8,0.6))', borderBottom: '2px solid #c9a227' }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.3em', color: '#a89878' }}>♜ KINGDOMS WORLD</div>
          <div style={{ fontSize: 16, color: '#e8c547', fontWeight: 700 }}>Эльдорас · ур. {cityLevel}</div>
          <div style={{ fontSize: 11, color: '#a89878' }}>{rulerName} · {RACES[race].name}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { Icon: GoldIcon, value: resources.gold, label: 'Золото' },
            { Icon: WoodIcon, value: resources.wood, label: 'Дерево' },
            { Icon: StoneIcon, value: resources.stone, label: 'Камень' },
            { Icon: FoodIcon, value: resources.food, label: 'Еда' },
            { Icon: ScienceIcon, value: resources.science, label: 'Наука' },
          ].map(({ Icon, value, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(30,22,16,0.9)', border: '1px solid #c9a227', borderRadius: 10, padding: '5px 10px', minWidth: 100 }}>
              <Icon size={20} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#e8c547' }}>{Math.floor(value)}</div>
                <div style={{ fontSize: 9, color: '#a89878' }}>{label}</div>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(30,22,16,0.9)', border: '1px solid #c9a227', borderRadius: 10, padding: '5px 10px', minWidth: 90 }}>
            <span style={{ fontSize: 18 }}>👥</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#e8c547' }}>{population}/{maxPopulation}</div>
              <div style={{ fontSize: 9, color: '#a89878' }}>Население</div>
            </div>
          </div>
        </div>
      </div>

      {/* Основная сцена */}
      <div style={{ position: 'relative', zIndex: 2, height: 'calc(100vh - 140px)', display: 'flex' }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {/* ГОРОД — SVG-спрайты */}
          {view === 'city' && (
            <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              {(Object.keys(BUILDINGS) as BuildingKey[]).map(key => {
                const def = BUILDINGS[key];
                const lvl = levels[key];
                const isBuilt = lvl > 0;
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedBuilding(key)}
                    style={{
                      position: 'absolute',
                      left: `${def.x}%`,
                      top: `${def.y}%`,
                      transform: 'translate(-50%, -50%)',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      opacity: isBuilt ? 1 : 0.45,
                      filter: isBuilt ? 'none' : 'grayscale(0.7)',
                      zIndex: 10,
                    }}
                  >
                    <BuildingSprite type={key} size={def.size} />
                    <div style={{
                      marginTop: -8,
                      padding: '2px 8px',
                      background: isBuilt ? 'rgba(20,14,8,0.9)' : 'rgba(40,30,20,0.8)',
                      border: isBuilt ? '1px solid #c9a227' : '1px dashed #6a5a3a',
                      borderRadius: 6,
                      fontSize: 11,
                      color: isBuilt ? '#e8c547' : '#a89878',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.6)',
                    }}>
                      {isBuilt ? `${def.name} · ${lvl}` : `Построить`}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* КАРТА МИРА */}
          {view === 'map' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
              <h2 style={{ fontSize: 22, color: '#e8c547', marginBottom: 12, textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>Карта мира 10×10</h2>
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 3,
                width: 'min(720px, 92vw)', aspectRatio: '1',
                background: 'rgba(20,14,8,0.7)', padding: 8, borderRadius: 12,
                border: '2px solid #c9a227',
              }}>
                {mapCells.map((c, i) => {
                  const color =
                    c.type === 'city' ? '#e8c547' :
                    c.type === 'resource' ? '#6ba368' :
                    c.type === 'enemy' ? '#b84a3a' :
                    c.type === 'neutral' ? '#7a7a7a' :
                    '#2a2018';
                  return (
                    <button
                      key={i}
                      onClick={() => addLog(`Клетка (${c.x}, ${c.y}): ${c.name ?? 'Пусто'}`)}
                      style={{
                        aspectRatio: '1',
                        background: color,
                        border: c.type === 'city' ? '2px solid #fff' : '1px solid #4a3a26',
                        borderRadius: 4,
                        cursor: 'pointer',
                        color: '#1a1410',
                        fontSize: 10,
                        fontWeight: 700,
                        fontFamily: 'Georgia, serif',
                        padding: 0,
                      }}
                      title={`(${c.x}, ${c.y}) ${c.name ?? 'Пусто'}`}
                    >
                      {c.type === 'city' ? '🏰' : c.type === 'enemy' ? '⚔' : c.type === 'resource' ? '🪙' : ''}
                    </button>
                  );
                })}
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: '#a89878' }}>
                🏰 Эльдорас · 🪙 Ресурсы · ⚔ Враг · 🕊️ Нейтрал
              </div>
            </div>
          )}

          {/* АРМИЯ */}
          {view === 'army' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, gap: 16, overflowY: 'auto' }}>
              <h2 style={{ fontSize: 24, color: '#e8c547', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>Армия</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, maxWidth: 800, width: '100%' }}>
                {(Object.keys(UNITS) as UnitKey[]).map(k => {
                  const u = UNITS[k];
                  return (
                    <div key={k} style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <div style={{ fontSize: 28 }}>{u.icon}</div>
                        <div>
                          <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700 }}>{u.name}</div>
                          <div style={{ fontSize: 12, color: '#a89878' }}>В строю: {army[k]}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 8 }}>
                        Атака {u.atk} · Защита {u.def} · HP {u.hp}
                      </div>
                      <button onClick={() => recruit(k)} style={{ width: '100%', padding: '8px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>
                        Нанять (🪙 {u.cost.gold} · 🌾 {u.cost.food})
                      </button>
                    </div>
                  );
                })}
              </div>
              <button onClick={attackEnemy} style={{ padding: '12px 30px', fontSize: 15, letterSpacing: '0.1em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #b84a3a, #8a2a1a)', color: '#fff', border: '2px solid #e74c3c', borderRadius: 8, cursor: 'pointer', boxShadow: '0 6px 20px rgba(184,74,58,0.5)' }}>
                ⚔ АТАКОВАТЬ ВРАГА
              </button>
            </div>
          )}
        </div>

        {/* Правая панель: лог событий */}
        <div style={{ width: 260, background: 'rgba(20,14,8,0.9)', borderLeft: '2px solid #c9a227', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12, letterSpacing: '0.25em', color: '#a89878' }}>📜 СОБЫТИЯ</div>
          <div style={{ flex: 1, overflowY: 'auto', background: '#0d0804', borderRadius: 8, padding: 8, fontSize: 11, lineHeight: 1.5, fontFamily: 'monospace' }}>
            {log.length === 0 && <div style={{ color: '#5a4a3a' }}>Пока пусто...</div>}
            {log.map((line, i) => (
              <div key={i} style={{ color: '#c8b898', marginBottom: 3 }}>{line}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Нижняя панель */}
      <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: 10 }}>
        {[
          { key: 'city', label: '🏰 ГОРОД' },
          { key: 'map', label: '🗺 КАРТА' },
          { key: 'army', label: '⚔ АРМИЯ' },
        ].map(t => (
          <button key={t.key} onClick={() => setView(t.key as any)} style={{
            padding: '10px 22px', fontSize: 13, letterSpacing: '0.08em',
            fontFamily: 'Georgia, serif', fontWeight: 700,
            background: view === t.key ? 'linear-gradient(180deg, #f5d76e, #b8860b)' : 'rgba(30,22,16,0.9)',
            color: view === t.key ? '#1a1410' : '#c8b898',
            border: '2px solid #c9a227', borderRadius: 10, cursor: 'pointer',
            boxShadow: view === t.key ? '0 6px 20px rgba(232,197,71,0.5)' : 'none',
          }}>{t.label}</button>
        ))}
      </div>

      {/* Модальное окно выбранного здания */}
      {selectedBuilding && (
        <div onClick={() => setSelectedBuilding(null)} style={{ position: 'absolute', inset: 0, zIndex: 30, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ width: 'min(440px, 92vw)', background: 'linear-gradient(160deg, #2a1f14, #1e1610)', border: '3px solid #c9a227', borderRadius: 14, padding: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.85)', maxHeight: '92vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <BuildingSprite type={selectedBuilding} size={80} />
              <div>
                <div style={{ fontSize: 18, color: '#e8c547', fontWeight: 700 }}>
                  {BUILDINGS[selectedBuilding].name}
                </div>
                <div style={{ fontSize: 13, color: '#a89878' }}>
                  Уровень {levels[selectedBuilding]} / {BUILDINGS[selectedBuilding].maxLevel}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 12 }}>
              {BUILDINGS[selectedBuilding].desc}
            </div>
            <div style={{ background: '#1a1410', borderRadius: 8, padding: 10, fontSize: 12, color: '#a89878', marginBottom: 12 }}>
              Стоимость улучшения: {Object.entries(BUILDINGS[selectedBuilding].cost).map(([r, v]) => `${v} ${r === 'gold' ? '🪙' : r === 'wood' ? '🪵' : r === 'stone' ? '🪨' : '🌾'}`).join(' · ')}
            </div>
            <button onClick={() => { upgradeBuilding(selectedBuilding); setSelectedBuilding(null); }} style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 14, marginBottom: 8 }}>
              УЛУЧШИТЬ
            </button>
            <button onClick={() => setSelectedBuilding(null)} style={{ width: '100%', padding: '8px 0', background: 'transparent', color: '#a89878', border: '1px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontSize: 13, cursor: 'pointer' }}>
              Закрыть
            </button>
          </div>
        </div>
      )}

      {/* Модальное окно боя */}
      {battleReport && (
        <div onClick={() => setBattleReport(null)} style={{ position: 'absolute', inset: 0, zIndex: 30, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ width: 'min(440px, 92vw)', background: 'linear-gradient(160deg, #2a1f14, #1e1610)', border: '3px solid #e8c547', borderRadius: 14, padding: 24, boxShadow: '0 20px 60px rgba(0,0,0,0.85)' }}>
            <div style={{ fontSize: 20, color: '#e8c547', fontWeight: 700, marginBottom: 12, textAlign: 'center' }}>Результат битвы</div>
            <div style={{ whiteSpace: 'pre-line', fontSize: 14, color: '#f0e6d2', marginBottom: 16, lineHeight: 1.6 }}>{battleReport}</div>
            <button onClick={() => setBattleReport(null)} style={{ width: '100%', padding: '10px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>ПОНЯТНО</button>
          </div>
        </div>
      )}
    </div>
  );
}
