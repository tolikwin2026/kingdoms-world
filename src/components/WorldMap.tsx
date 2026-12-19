import { useCallback, useEffect, useMemo, useState } from 'react';
import './WorldMap.css';

const API_URL = 'https://kingdoms-world-server.onrender.com';
const STORAGE_KEY = 'kingdoms_world_cities';
const HEX_R = 48;

type Terrain = 'grass' | 'water' | 'rock' | 'castle';
type City = { id: string; name: string; q: number; r: number; ownerId: string | number | null };
type Cell = { q: number; r: number; x: number; y: number; terrain: Terrain };
type ApiCity = {
  id?: string | number; name?: string; q?: number; r?: number; x?: number; y?: number;
  player_id?: string | number; owner_id?: string | number; ownerId?: string | number;
};

const water = new Set([
  '0,0','0,1','0,2','1,0','1,1','1,2','7,0','7,1','8,0','8,1','8,2',
  '0,5','0,6','1,6','2,6','7,5','8,4','8,5','8,6','2,0','6,6',
]);
const rocks = new Set(['2,2','6,2','1,4','7,4','3,5','5,1']);
const keyOf = (q: number, r: number) => `${q},${r}`;
const terrainAt = (q: number, r: number): Terrain =>
  keyOf(q, r) === '4,3' ? 'castle' :
  water.has(keyOf(q, r)) ? 'water' :
  rocks.has(keyOf(q, r)) ? 'rock' : 'grass';

const hexPoints = (x: number, y: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 180 * (60 * i - 30);
    return `${x + HEX_R * Math.cos(a)},${y + HEX_R * Math.sin(a)}`;
  }).join(' ');

function getToken() {
  return localStorage.getItem('token') || localStorage.getItem('authToken') || localStorage.getItem('jwt');
}

function ownerFromToken(): string | number | null {
  try {
    const t = getToken();
    if (!t) return null;
    const payload = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.id ?? payload.player_id ?? payload.userId ?? null;
  } catch { return null; }
}

function normalizeCity(c: ApiCity, i: number): City | null {
  const q = Number(c.q ?? c.x);
  const r = Number(c.r ?? c.y);
  if (!Number.isInteger(q) || !Number.isInteger(r) || q < 0 || q > 8 || r < 0 || r > 6) return null;
  return {
    id: String(c.id ?? `city-${q}-${r}-${i}`),
    name: String(c.name ?? 'Новый город'),
    q, r, ownerId: c.player_id ?? c.owner_id ?? c.ownerId ?? null,
  };
}

function readLocal(): City[] {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value.map(normalizeCity).filter(Boolean) as City[] : [];
  } catch { return []; }
}
function saveLocal(cities: City[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="wm-tree">
      <ellipse cx="2" cy="18" rx="19" ry="7" fill="#18351f" opacity=".28" />
      <path d="M-3 15L-1-8H5L7 15Z" fill="#76502e" stroke="#4d3826" strokeWidth="1.5" />
      <circle cx="0" cy="-13" r="15" fill="#245b31" />
      <circle cx="-10" cy="-7" r="11" fill="#36783b" />
      <circle cx="10" cy="-7" r="12" fill="#2c6b36" />
      <circle cx="-5" cy="-22" r="9" fill="#4a8a43" />
      <circle cx="8" cy="-20" r="8" fill="#397b3b" />
      <circle cx="-8" cy="-10" r="3" fill="#78a84b" opacity=".65" />
    </g>
  );
}

function Rock({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="10" rx="19" ry="7" fill="#1c2a20" opacity=".3" />
      <path d="M-18 7L-15-5-5-15 7-13 18 1 13 9Z" fill="#777d70" stroke="#454d43" strokeWidth="2" />
      <path d="M-15-5L-5-15 1-3-7 6Z" fill="#b5b39d" />
      <path d="M1-3L7-13 18 1 8 4Z" fill="#8f9584" />
    </g>
  );
}

function Forest({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Tree x={-20} y={7} scale={.85} />
      <Tree x={13} y={-3} scale={1.08} />
      <Tree x={39} y={12} scale={.78} />
      <Tree x={5} y={28} scale={.68} />
    </g>
  );
}

function River({ d, width = 72 }: { d: string; width?: number }) {
  return (
    <g className="wm-river">
      <path d={d} fill="none" stroke="#176b83" strokeWidth={width + 10} strokeLinecap="round" />
      <path d={d} fill="none" stroke="url(#wm-water)" strokeWidth={width} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#a4e6df" strokeWidth="2.5" strokeDasharray="22 38" opacity=".42" />
    </g>
  );
}

function Road({ d, width = 17 }: { d: string; width?: number }) {
  return (
    <g className="wm-road">
      <path d={d} fill="none" stroke="#a98a52" strokeWidth={width + 5} strokeLinecap="round" />
      <path d={d} fill="none" stroke="url(#wm-road-fill)" strokeWidth={width} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#f3dfaa" strokeWidth="1.5" strokeDasharray="2 13" opacity=".5" />
    </g>
  );
}

/* The central human stronghold: curtain walls, corner towers, gatehouse and keep. */
function HumanCastle() {
  return (
    <g className="wm-castle-art" transform="translate(700 425)" pointerEvents="none">
      <ellipse cx="0" cy="74" rx="172" ry="45" fill="#15271a" opacity=".34" />
      <path d="M-154 54L-139 25-112 12H112L139 25 154 54 125 73H-125Z"
        fill="#b6a98a" stroke="#5d503b" strokeWidth="4" />
      <path d="M-133 30H133V57H-133Z" fill="#d2c5a5" stroke="#75664c" strokeWidth="3" />
      <path d="M-124 35H124" stroke="#f0e2c1" strokeWidth="3" opacity=".7" />

      {/* Rear curtain wall */}
      <path d="M-112 5V-74H-78V-96H78V-74H112V5"
        fill="#c8bea4" stroke="#665b49" strokeWidth="5" />
      <path d="M-112-72H-78M-78-94H78M78-72H112" stroke="#eee2c6" strokeWidth="3" />
      {[-101,-84,-67,-50,-33,-16,1,18,35,52,69,86,103].map(x =>
        <path key={x} d={`M${x} -95v-10h9v10`} fill="#d9cfb6" stroke="#665b49" strokeWidth="2" />
      )}

      {/* Side towers */}
      {[-122,122].map((x, i) => (
        <g key={x} transform={`translate(${x} -61)`}>
          <rect x="-21" y="-25" width="42" height="91" fill="#cfc4a8" stroke="#625741" strokeWidth="4" />
          <path d="M-25-25L0-63 25-25Z" fill={i ? '#315e7c' : '#9d4c32'} stroke="#e0d1ad" strokeWidth="3" />
          <path d="M-22-25H22" stroke="#f1e4c5" strokeWidth="4" />
          <rect x="-5" y="7" width="10" height="19" fill="#384b4a" stroke="#6b5b43" />
          <path d="M0-63V-81" stroke="#72502c" strokeWidth="2" />
          <path d="M0-81L24-74 0-67Z" fill="#d9b34d" />
        </g>
      ))}

      {/* Front gatehouse and battlements */}
      <path d="M-54 57V13H54V57Z" fill="#c9bea3" stroke="#655a47" strokeWidth="4" />
      <path d="M-60 15H60V27H-60Z" fill="#e1d5b9" stroke="#75664c" strokeWidth="2" />
      {[-47,-29,-11,7,25,43].map(x =>
        <rect key={x} x={x} y="5" width="10" height="13" fill="#d9cfb6" stroke="#665b49" strokeWidth="1.5" />
      )}
      <path d="M-17 57V29Q0 3 17 29V57Z" fill="#493b2c" stroke="#e0d2b2" strokeWidth="3" />
      <path d="M-13 56V31Q0 12 13 31V56Z" fill="#211f1a" />

      {/* Main keep */}
      <rect x="-37" y="-82" width="74" height="106" fill="#e0d5b9" stroke="#655a47" strokeWidth="4" />
      <path d="M-44-82L0-132 44-82Z" fill="#a94e32" stroke="#e4d4b0" strokeWidth="4" />
      <path d="M-32-82L0-118 32-82" fill="#bd603b" />
      <rect x="-11" y="-54" width="22" height="31" rx="10" fill="#294b55" stroke="#f1dfb8" strokeWidth="3" />
      <path d="M-4-53V-25M4-53V-25" stroke="#d7c89e" strokeWidth="2" />
      <rect x="-7" y="-2" width="14" height="26" fill="#513b2b" stroke="#e0d1ad" strokeWidth="2" />

      {/* Keep roof tower */}
      <rect x="-17" y="-139" width="34" height="57" fill="#d6c9aa" stroke="#665a46" strokeWidth="3" />
      <path d="M-22-139L0-171 22-139Z" fill="#315d7a" stroke="#e4d5b5" strokeWidth="3" />
      <path d="M0-171V-191" stroke="#75512d" strokeWidth="2" />
      <path d="M0-191L31-182 0-173Z" fill="#e0b84e" />
      <path d="M-17-130H17" stroke="#f3e5c7" strokeWidth="3" />

      {/* Small windows, stone joints and pennants */}
      {[-25,25].map(x => <g key={x}>
        <rect x={x-5} y="-65" width="10" height="17" rx="5" fill="#315568" stroke="#f0dfbd" strokeWidth="2" />
        <path d={`M${x} -64v14`} stroke="#d8c99e" strokeWidth="1.5" />
      </g>)}
      <path d="M-35-75H35M-35-36H35M-35 3H35" stroke="#9e9278" strokeWidth="1" opacity=".55" />
      <path d="M-137-48V-79M137-48V-79" stroke="#704b2b" strokeWidth="2" />
      <path d="M-137-79L-111-72-137-64Z" fill="#d9b44b" />
      <path d="M137-79L163-72 137-64Z" fill="#315d7a" />
    </g>
  );
}

function FortressWalls() {
  return (
    <g className="wm-walls" pointerEvents="none">
      {/* Broad irregular wall circuit around the castle's central hex district */}
      <path d="M565 306L610 277 785 277 830 307 900 390 900 491 830 566 785 598 610 598 565 566 495 491 495 390Z"
        fill="#8c8066" fillOpacity=".08" stroke="#594d3b" strokeWidth="17" strokeLinejoin="round" />
      <path d="M565 306L610 277 785 277 830 307 900 390 900 491 830 566 785 598 610 598 565 566 495 491 495 390Z"
        fill="none" stroke="#d3c7a8" strokeWidth="11" strokeLinejoin="round" />
      <path d="M565 306L610 277 785 277 830 307 900 390 900 491 830 566 785 598 610 598 565 566 495 491 495 390Z"
        fill="none" stroke="#f0e4c8" strokeWidth="2" strokeDasharray="5 8" opacity=".8" />
      {[
        [565,306,-35],[610,277,0],[785,277,0],[830,307,35],
        [900,390,90],[900,491,90],[830,566,145],[785,598,180],
        [610,598,180],[565,566,215],[495,491,270],[495,390,270],
      ].map(([x,y,rot],i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <rect x="-18" y="-19" width="36" height="38" rx="3" fill="#cfc3a5" stroke="#665a46" strokeWidth="3" />
          <path d="M-20-19H20V-27H11V-34H2V-27H-7V-34H-16V-27H-20Z"
            fill="#ded3b8" stroke="#665a46" strokeWidth="2" />
          <path d="M-8-7H8V8H-8Z" fill="#5a5141" opacity=".7" />
          <path d="M-13-15H13" stroke="#f5e8ca" strokeWidth="2" />
        </g>
      ))}
      {/* Main gate in the southern wall */}
      <g transform="translate(700 597)">
        <path d="M-28 0V-28Q0-62 28-28V0Z" fill="#54402d" stroke="#e1d4b6" strokeWidth="5" />
        <path d="M-19 0V-28Q0-51 19-28V0" fill="#241f18" />
        <path d="M-31-5H31" stroke="#d9c9a7" strokeWidth="5" />
      </g>
    </g>
  );
}

export default function WorldMap() {
  const [cities, setCities] = useState<City[]>([]);
  const [selected, setSelected] = useState<Cell | null>(null);
  const [name, setName] = useState('Новый город');
  const [hover, setHover] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [connection, setConnection] = useState<'loading' | 'online' | 'local'>('loading');

  const cells = useMemo(() => Array.from({ length: 63 }, (_, i) => {
    const q = i % 9;
    const r = Math.floor(i / 9);
    const step = HEX_R * 1.72;
    return {
      q, r,
      x: 292 + q * step + (r % 2) * step / 2,
      y: 145 + r * HEX_R * 1.52,
      terrain: terrainAt(q, r),
    };
  }), []);

  const cityAt = useCallback((q: number, r: number) => cities.find(c => c.q === q && c.r === r), [cities]);
  const toast = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2600);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const local = readLocal();
      const t = getToken();
      try {
        if (!t) throw new Error('No token');
        const res = await fetch(`${API_URL}/api/cities`, {
          headers: { Authorization: `Bearer ${t}`, Accept: 'application/json' },
        });
        if (!res.ok) throw new Error(`GET cities ${res.status}`);
        const data = await res.json();
        const list = Array.isArray(data) ? data : (data.cities ?? []);
        const loaded = list.map(normalizeCity).filter(Boolean) as City[];
        const merged = [...loaded];
        local.forEach(localCity => {
          if (!merged.some(serverCity => serverCity.q === localCity.q && serverCity.r === localCity.r)) merged.push(localCity);
        });
        if (!cancelled) {
          setCities(merged);
          saveLocal(merged);
          setConnection('online');
        }
      } catch {
        if (!cancelled) {
          setCities(local);
          setConnection('local');
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const clickCell = (cell: Cell) => {
    if (cell.terrain === 'water' || cell.terrain === 'rock') {
      toast('Здесь нельзя строить');
      return;
    }
    if (cell.terrain === 'castle') {
      toast('Здесь расположен центральный замок');
      return;
    }
    if (cityAt(cell.q, cell.r)) {
      toast('Здесь уже есть город');
      return;
    }
    setName('Новый город');
    setSelected(cell);
  };

  const createCity = async () => {
    if (!selected || saving) return;
    const cityName = name.trim().slice(0, 32);
    if (!cityName) { toast('Введите название города'); return; }
    if (cityAt(selected.q, selected.r)) {
      toast('Здесь уже есть город');
      setSelected(null);
      return;
    }

    setSaving(true);
    const localCity: City = {
      id: `local-${Date.now()}`, name: cityName, q: selected.q, r: selected.r,
      ownerId: ownerFromToken(),
    };

    try {
      const t = getToken();
      if (!t) throw new Error('Нет токена авторизации');
      const res = await fetch(`${API_URL}/api/cities`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${t}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name: cityName, q: selected.q, r: selected.r }),
      });
      if (!res.ok) {
        const error = await res.json().catch(() => null);
        throw new Error(error?.error || `POST cities ${res.status}`);
      }
      const data = await res.json().catch(() => ({}));
      const raw = (data.city ?? data) as ApiCity;
      const saved = normalizeCity({
        ...raw, name: raw.name ?? cityName, q: raw.q ?? selected.q, r: raw.r ?? selected.r,
      }, 0) ?? localCity;
      setCities(previous => {
        const next = [...previous.filter(c => c.q !== saved.q || c.r !== saved.r), saved];
        saveLocal(next);
        return next;
      });
      setConnection('online');
      toast(`Город «${cityName}» основан`);
      setSelected(null);
    } catch (error) {
      setCities(previous => {
        const next = [...previous.filter(c => c.q !== localCity.q || c.r !== localCity.r), localCity];
        saveLocal(next);
        return next;
      });
      setConnection('local');
      toast('Сервер недоступен. Город сохранён локально');
      console.error(error);
      setSelected(null);
    } finally { setSaving(false); }
  };

  const forests = [[80,190,1],[190,350,.9],[1235,170,1.05],[1300,360,.9],[115,700,1],[275,780,.85],[1170,745,1],[1300,650,.85],[490,75,.8],[950,85,.8],[1050,610,.9],[360,670,.8],[80,520,.8],[1250,500,.8],[1000,820,.8],[430,820,.9]] as const;
  const stones = [[185,255,1],[1185,275,.9],[205,605,.85],[1190,690,.9],[510,780,.8],[930,130,.75],[1090,545,.7]] as const;
  const flowerPatches = [[260,170],[1130,600],[360,740],[1010,300],[130,570],[880,760]] as const;

  return (
    <main className="world-map-screen">
      <header className="wm-topbar">
        <div className="wm-brand"><span className="wm-crown">♛</span><span>Королевство Светлой Короны</span></div>
        <div className={`wm-server-status ${connection}`}>
          {connection === 'loading' ? 'Загрузка карты…' : connection === 'online' ? 'Сервер подключён' : 'Локальный режим'}
        </div>
      </header>

      <div className="wm-map-wrap">
        <svg className="wm-svg" viewBox="0 0 1400 900" role="img"
          aria-label="Карта мира Королевства Светлой Короны" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="wm-grass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#79a94b" /><stop offset=".48" stopColor="#91b85a" /><stop offset="1" stopColor="#4f803e" />
            </linearGradient>
            <linearGradient id="wm-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#78d0d2" /><stop offset=".5" stopColor="#39a4ba" /><stop offset="1" stopColor="#217b9a" />
            </linearGradient>
            <linearGradient id="wm-road-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4e0ad" /><stop offset="1" stopColor="#c5a36b" />
            </linearGradient>
            <linearGradient id="wm-stone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e4dac0" /><stop offset="1" stopColor="#9b9077" />
            </linearGradient>
            <pattern id="wm-grass-texture" width="38" height="34" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="8" r="1.3" fill="#d9e89a" opacity=".38" />
              <circle cx="25" cy="20" r="1.4" fill="#315f32" opacity=".27" />
              <path d="M13 28l3-5m0 5l3-4" stroke="#e2ecad" strokeWidth="1" opacity=".25" />
            </pattern>
            <pattern id="wm-hex-grass" width="24" height="22" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="6" r="1" fill="#e3edaa" opacity=".24" />
              <circle cx="17" cy="16" r="1" fill="#254e2b" opacity=".22" />
            </pattern>
            <filter id="wm-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="wm-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          <rect width="1400" height="900" fill="url(#wm-grass)" />
          <rect width="1400" height="900" fill="url(#wm-grass-texture)" />
          <path d="M0 0H1400V900H0Z" fill="#6f9c45" opacity=".08" />

          {/* Waterways behind the road network */}
          <River d="M-45 270C105 175 155 390 310 330S520 180 650 280 855 390 990 265 1210 175 1450 300" width={76} />
          <River d="M-30 730C155 650 250 810 425 720S665 620 820 700 1125 820 1430 660" width={55} />
          <River d="M270 900C335 795 410 765 430 700S470 600 560 590" width={33} />

          {/* Roads linking the surrounding resource sites to the castle */}
          <Road d="M-20 475C160 415 245 520 390 462S650 390 785 470 1080 555 1420 430" width={18} />
          <Road d="M140 -20C200 165 335 190 420 300S520 505 680 540 940 660 1050 920" width={15} />
          <Road d="M1040 -20C930 140 1040 250 1150 350S1220 560 1410 615" width={15} />
          <Road d="M-20 835C190 760 270 850 420 825" width={12} />

          {/* Flower meadows */}
          {flowerPatches.map(([x,y],i) => (
            <g key={i} transform={`translate(${x} ${y})`} opacity=".78">
              {Array.from({length:22},(_,j) => <circle key={j} cx={Math.sin(j*12.3)*34} cy={Math.cos(j*7.7)*25} r={j%4===0?3:2} fill={j%2?'#b8d46b':'#d7c1e7'} />)}
            </g>
          ))}

          {forests.map(([x,y,s],i) => <Forest key={i} x={x} y={y} scale={s} />)}
          {stones.map(([x,y,s],i) => <Rock key={i} x={x} y={y} scale={s} />)}

          {/* Resource clusters in the outer landscape */}
          <g className="wm-resource-sites">
            <g transform="translate(270 205)"><ellipse rx="34" ry="16" fill="#294b2a" opacity=".3"/><path d="M-27 4L-18-9 0-15 19-7 28 5 9 12-15 10Z" fill="#e6bb48" stroke="#a67b27" strokeWidth="2"/><circle cx="-8" cy="-1" r="3" fill="#fff0a0"/><circle cx="8" cy="2" r="3" fill="#fff0a0"/></g>
            <g transform="translate(1110 205)"><ellipse rx="34" ry="16" fill="#294b2a" opacity=".3"/><path d="M-27 4L-18-9 0-15 19-7 28 5 9 12-15 10Z" fill="#e6bb48" stroke="#a67b27" strokeWidth="2"/><circle cx="-8" cy="-1" r="3" fill="#fff0a0"/><circle cx="8" cy="2" r="3" fill="#fff0a0"/></g>
            <g transform="translate(1235 520)"><ellipse rx="31" ry="13" fill="#294b2a" opacity=".3"/><circle cx="-13" cy="0" r="5" fill="#b64d79"/><circle cx="0" cy="-5" r="6" fill="#d46b94"/><circle cx="14" cy="1" r="5" fill="#b64d79"/><circle cx="3" cy="7" r="4" fill="#e38bad"/></g>
          </g>

          {/* Fortress walls sit above the terrain and below the interactive hex overlays. */}
          <FortressWalls />

          {/* Hex territory overlay */}
          <g className="wm-hex-layer">
            {cells.map(cell => {
              const k = keyOf(cell.q, cell.r);
              const city = cityAt(cell.q, cell.r);
              const active = hover === k;
              const blocked = cell.terrain !== 'grass';
              const fill = city ? 'rgba(126,91,39,.72)' :
                cell.terrain === 'water' ? 'rgba(24,111,143,.42)' :
                cell.terrain === 'rock' ? 'rgba(75,76,67,.58)' :
                cell.terrain === 'castle' ? 'rgba(139,102,47,.38)' : 'rgba(26,55,27,.19)';
              return (
                <g key={k} className={`wm-hex ${blocked ? 'blocked' : 'buildable'} ${city ? 'occupied' : ''} ${active ? 'hovered' : ''}`}
                  onMouseEnter={() => setHover(k)} onMouseLeave={() => setHover(null)}
                  onClick={() => clickCell(cell)} role="button" tabIndex={0}
                  aria-label={`Ячейка ${cell.q}, ${cell.r}`}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); clickCell(cell); }
                  }}>
                  <polygon points={hexPoints(cell.x, cell.y)} fill={fill}
                    stroke={active ? '#ffe58a' : 'rgba(238,229,190,.54)'}
                    strokeWidth={active ? 4 : 1.25} filter={active ? 'url(#wm-glow)' : undefined} />
                  {cell.terrain === 'grass' && <polygon points={hexPoints(cell.x, cell.y)} fill="url(#wm-hex-grass)" opacity=".8" pointerEvents="none" />}
                  {cell.terrain === 'water' && <path d={`M${cell.x-17} ${cell.y}q9-8 18 0t18 0`} fill="none" stroke="#a8e9e7" strokeWidth="2.4" opacity=".8" pointerEvents="none" />}
                  {cell.terrain === 'rock' && <g transform={`translate(${cell.x} ${cell.y}) scale(.48)`} pointerEvents="none"><Rock x={0} y={0} /></g>}
                  {cell.terrain === 'castle' && <text x={cell.x} y={cell.y+6} textAnchor="middle" fontSize="19" pointerEvents="none">♜</text>}
                  {city && <g pointerEvents="none">
                    <text x={cell.x} y={cell.y-5} textAnchor="middle" fontSize="25">🏰</text>
                    <text x={cell.x} y={cell.y+21} textAnchor="middle" className="wm-city-label">{city.name}</text>
                  </g>}
                  {!city && !blocked && active && <text x={cell.x} y={cell.y+8} textAnchor="middle" className="wm-build-hint">+</text>}
                </g>
              );
            })}
          </g>

          <HumanCastle />
          <g className="wm-compass" transform="translate(1310 110)">
            <circle r="31" fill="#17251b" stroke="#d0a83f" strokeWidth="2.5" />
            <circle r="24" fill="none" stroke="#8f7538" strokeWidth="1" />
            <path d="M0-23L8 0 0 23-8 0Z" fill="#e0bd58" />
            <path d="M0-23L0 23 8 0Z" fill="#f3e2aa" />
            <text y="-39" textAnchor="middle" fill="#f3d987" fontSize="14">N</text>
          </g>
        </svg>
      </div>

      <footer className="wm-bottom-bar">
        <div className="wm-bottom-title">
          <span>♛</span>
          <div><strong>Земли Светлой Короны</strong><small>Карта королевства · 9 × 7 ячеек</small></div>
        </div>
        <div className="wm-city-count">Основано городов: <strong>{cities.length}</strong></div>
      </footer>

      {notice && <div className="wm-toast" role="status">{notice}</div>}

      {selected && (
        <div className="wm-modal-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget && !saving) setSelected(null);
        }}>
          <section className="wm-modal" role="dialog" aria-modal="true" aria-labelledby="wm-modal-title">
            <div className="wm-modal-emblem">♜</div>
            <h2 id="wm-modal-title">Основание города</h2>
            <p className="wm-modal-coordinates">Координаты ячейки: <strong>q={selected.q}, r={selected.r}</strong></p>
            <label htmlFor="wm-city-name">Название города</label>
            <input id="wm-city-name" value={name} maxLength={32} autoFocus
              onChange={event => setName(event.target.value.slice(0, 32))}
              onKeyDown={event => {
                if (event.key === 'Enter') void createCity();
                if (event.key === 'Escape' && !saving) setSelected(null);
              }} />
            <div className="wm-char-count">{name.length}/32</div>
            <div className="wm-modal-actions">
              <button className="wm-button secondary" onClick={() => setSelected(null)} disabled={saving}>Отмена</button>
              <button className="wm-button primary" onClick={() => void createCity()} disabled={saving || !name.trim()}>
                {saving ? 'Сохранение…' : 'Основать город'}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
