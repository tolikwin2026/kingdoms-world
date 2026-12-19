import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './WorldMap.css';

const API_URL = 'https://kingdoms-world-server.onrender.com';
const STORAGE_KEY = 'kingdoms_world_cities';
const RADIUS = 48;

type City = { id: string; name: string; q: number; r: number; ownerId: string | number | null };
type Cell = { q: number; r: number; x: number; y: number; terrain: 'grass'|'water'|'rock'|'castle' };
type ApiCity = { id?: string|number; name?: string; q?: number; r?: number; x?: number; y?: number; player_id?: string|number; owner_id?: string|number; ownerId?: string|number };

const water = new Set(['0,0','0,1','0,2','1,0','1,1','1,2','7,0','7,1','8,0','8,1','8,2','0,5','0,6','1,6','2,6','7,5','8,4','8,5','8,6','2,0','6,6']);
const rocks = new Set(['2,2','6,2','1,4','7,4','3,5','5,1']);
const keyOf = (q:number,r:number) => `${q},${r}`;
const terrainAt = (q:number,r:number):Cell['terrain'] => keyOf(q,r)==='4,3'?'castle':water.has(keyOf(q,r))?'water':rocks.has(keyOf(q,r))?'rock':'grass';
const points = (x:number,y:number) => Array.from({length:6},(_,i)=>{const a=Math.PI/180*(60*i-30);return `${x+RADIUS*Math.cos(a)},${y+RADIUS*Math.sin(a)}`}).join(' ');

function token() { return localStorage.getItem('token') || localStorage.getItem('authToken') || localStorage.getItem('jwt'); }
function ownerFromToken():string|number|null {
  try { const t=token(); if(!t)return null; const b=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'); const p=JSON.parse(atob(b)); return p.id??p.player_id??p.userId??null; } catch { return null; }
}
function normalize(c:ApiCity,i:number):City|null {
  const q=Number(c.q??c.x), r=Number(c.r??c.y);
  if(!Number.isInteger(q)||!Number.isInteger(r)||q<0||q>8||r<0||r>6)return null;
  return {id:String(c.id??`city-${q}-${r}-${i}`),name:String(c.name??'Новый город'),q,r,ownerId:c.player_id??c.owner_id??c.ownerId??null};
}
function readLocal():City[] {
  try { const a=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); return Array.isArray(a)?a.map(normalize).filter(Boolean) as City[]:[]; } catch { return []; }
}
function saveLocal(c:City[]) { localStorage.setItem(STORAGE_KEY,JSON.stringify(c)); }

function Tree({x,y,s=1}:{x:number;y:number;s?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy="12" rx="14" ry="5" fill="#172b19" opacity=".3"/><path d="M-2 10V-6H3V10" fill="#68472b"/><circle cy="-10" r="12" fill="#1e542d"/><circle cx="-7" cy="-5" r="7" fill="#286b36"/><circle cx="7" cy="-5" r="7" fill="#397c3c"/><circle cy="-17" r="6" fill="#4a8b43"/></g>;
}
function Rock({x,y}:{x:number;y:number}) {
  return <g transform={`translate(${x} ${y})`}><ellipse cy="9" rx="17" ry="6" fill="#172019" opacity=".3"/><path d="M-15 7L-12-4-3-13 8-10 16 1 12 8Z" fill="#77786a" stroke="#42483e" strokeWidth="2"/><path d="M-12-4L-3-13 2-2-5 5Z" fill="#aaa58c"/></g>;
}
function Castle() {
  return <g transform="translate(700 430)" pointerEvents="none"><ellipse cy="43" rx="92" ry="25" fill="#172519" opacity=".3"/><path d="M-70 28L-60-5H60L70 28Z" fill="#b9b29b" stroke="#5d5547" strokeWidth="3"/><path d="M-50-5V-58H-26V-5M26-5V-58H50V-5" fill="#c9c0a8" stroke="#665b49" strokeWidth="3"/><path d="M-57-58L-38-84-19-58ZM19-58L38-84 57-58Z" fill="#315c78" stroke="#d4c7a6" strokeWidth="3"/><rect x="-17" y="-38" width="34" height="66" fill="#d7c9a7" stroke="#655944" strokeWidth="3"/><path d="M-21-38L0-65 21-38Z" fill="#b65b32" stroke="#e1c18b" strokeWidth="3"/><rect x="-5" y="3" width="10" height="25" rx="5" fill="#523b2b"/><path d="M-39-84V-103M39-84V-103M0-65V-85" stroke="#62442c" strokeWidth="2"/><path d="M-39-102L-18-96-39-89ZM39-102L60-96 39-89ZM0-85L20-79 0-73Z" fill="#d7a43c"/></g>;
}

export default function WorldMap() {
  const [cities,setCities]=useState<City[]>([]);
  const [selected,setSelected]=useState<Cell|null>(null);
  const [name,setName]=useState('Новый город');
  const [hover,setHover]=useState<string|null>(null);
  const [notice,setNotice]=useState('');
  const [saving,setSaving]=useState(false);
  const [connection,setConnection]=useState<'loading'|'online'|'local'>('loading');

  const cells=useMemo(()=>Array.from({length:63},(_,i)=>{
    const q=i%9,r=Math.floor(i/9),step=RADIUS*1.72;
    return {q,r,x:270+q*step+(r%2)*step/2,y:155+r*RADIUS*1.52,terrain:terrainAt(q,r)};
  }),[]);
  const cityAt=useCallback((q:number,r:number)=>cities.find(c=>c.q===q&&c.r===r),[cities]);
  const toast=(s:string)=>{setNotice(s);window.setTimeout(()=>setNotice(''),2600);};

  useEffect(()=>{
    let cancelled=false;
    (async()=>{
      const local=readLocal(), t=token();
      try {
        if(!t) throw new Error('No token');
        const res=await fetch(`${API_URL}/api/cities`,{headers:{Authorization:`Bearer ${t}`,Accept:'application/json'}});
        if(!res.ok) throw new Error(`GET cities ${res.status}`);
        const data=await res.json();
        const list=Array.isArray(data)?data:(data.cities??[]);
        const loaded=list.map(normalize).filter(Boolean) as City[];
        // Keep locally-created fallback cities too; server data wins on coordinate conflicts.
        const merged=[...loaded];
        for (const localCity of local) {
          if (!merged.some(serverCity => serverCity.q===localCity.q && serverCity.r===localCity.r)) merged.push(localCity);
        }
        if(!cancelled){setCities(merged);saveLocal(merged);setConnection('online');}
      } catch { if(!cancelled){setCities(local);setConnection('local');} }
    })();
    return ()=>{cancelled=true;};
  },[]);

  const clickCell=(c:Cell)=>{
    if(c.terrain==='water'||c.terrain==='rock'){toast('Здесь нельзя строить');return;}
    if(c.terrain==='castle'){toast('Здесь расположен центральный замок');return;}
    if(cityAt(c.q,c.r)){toast('Здесь уже есть город');return;}
    setName('Новый город');setSelected(c);
  };

  const createCity=async()=>{
    if(!selected||saving)return;
    const cityName=name.trim().slice(0,32);
    if(!cityName){toast('Введите название города');return;}
    if(cityAt(selected.q,selected.r)){toast('Здесь уже есть город');setSelected(null);return;}
    setSaving(true);
    const localCity:City={id:`local-${Date.now()}`,name:cityName,q:selected.q,r:selected.r,ownerId:ownerFromToken()};
    try {
      const t=token(); if(!t)throw new Error('Нет токена авторизации');
      const res=await fetch(`${API_URL}/api/cities`,{method:'POST',headers:{Authorization:`Bearer ${t}`,'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:cityName,q:selected.q,r:selected.r})});
      if(!res.ok){const e=await res.json().catch(()=>null);throw new Error(e?.error||`POST cities ${res.status}`);}
      const data=await res.json().catch(()=>({}));
      const raw=(data.city??data) as ApiCity;
      const saved=normalize({...raw,name:raw.name??cityName,q:raw.q??selected.q,r:raw.r??selected.r},0)??localCity;
      setCities(prev=>{const next=[...prev.filter(c=>c.q!==saved.q||c.r!==saved.r),saved];saveLocal(next);return next;});
      setConnection('online');toast(`Город «${cityName}» основан`);setSelected(null);
    } catch(e) {
      setCities(prev=>{const next=[...prev,localCity];saveLocal(next);return next;});
      setConnection('local');toast('Сервер недоступен. Город сохранён локально');setSelected(null);console.error(e);
    } finally {setSaving(false);}
  };

  const trees=[[85,180,1.1],[170,330,1.2],[1250,170,1.1],[1300,350,1.2],[120,690,1.2],[280,790,1],[1160,760,1.1],[1320,650,1.1],[520,90,.9],[920,90,.9],[1040,600,1],[360,690,.9],[85,520,.9],[1260,500,.9],[1000,820,.9],[450,820,1]];
  const stones=[[190,250],[1190,270],[200,600],[1190,690],[500,780],[930,130]];

  return <main className="world-map-screen">
    <header className="wm-topbar">
      <div className="wm-brand"><span className="wm-crown">♛</span><span>Королевство Светлой Короны</span></div>
      <div className={`wm-server-status ${connection}`}>{connection==='loading'?'Загрузка карты…':connection==='online'?'Сервер подключён':'Локальный режим'}</div>
    </header>
    <div className="wm-map-wrap">
      <svg className="wm-svg" viewBox="0 0 1400 900" role="img" aria-label="Карта мира Королевства Светлой Короны" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="wm-grass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#648d3f"/><stop offset=".48" stopColor="#83a94c"/><stop offset="1" stopColor="#426f35"/></linearGradient>
          <linearGradient id="wm-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#68c1c6"/><stop offset="1" stopColor="#247c9b"/></linearGradient>
          <linearGradient id="wm-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9d39a"/><stop offset="1" stopColor="#b99b62"/></linearGradient>
          <pattern id="wm-grass-dots" width="34" height="28" patternUnits="userSpaceOnUse"><circle cx="5" cy="7" r="1.2" fill="#c3d77a" opacity=".38"/><circle cx="24" cy="18" r="1.5" fill="#254e2b" opacity=".25"/></pattern>
          <filter id="wm-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect width="1400" height="900" fill="url(#wm-grass)"/><rect width="1400" height="900" fill="url(#wm-grass-dots)"/>
        <path d="M-40 260C130 160 160 390 320 330S520 180 650 280 850 390 980 260 1200 170 1450 300" fill="none" stroke="#1b7189" strokeWidth="92"/>
        <path d="M-40 260C130 160 160 390 320 330S520 180 650 280 850 390 980 260 1200 170 1450 300" fill="none" stroke="url(#wm-water)" strokeWidth="82"/>
        <path d="M-20 720C180 650 250 800 430 710S670 620 820 700 1120 820 1430 660" fill="none" stroke="#1b7189" strokeWidth="65"/>
        <path d="M-20 720C180 650 250 800 430 710S670 620 820 700 1120 820 1430 660" fill="none" stroke="url(#wm-water)" strokeWidth="56"/>
        <path d="M-20 470C170 410 240 520 390 460S650 390 780 470 1080 560 1420 430" fill="none" stroke="#c4a66c" strokeWidth="24"/>
        <path d="M-20 470C170 410 240 520 390 460S650 390 780 470 1080 560 1420 430" fill="none" stroke="url(#wm-road)" strokeWidth="17"/>
        <path d="M140 0C200 170 340 190 420 300S520 510 680 540 940 660 1050 900" fill="none" stroke="url(#wm-road)" strokeWidth="15"/>
        <path d="M1040-20C930 140 1040 250 1150 350S1220 560 1400 610" fill="none" stroke="url(#wm-road)" strokeWidth="15"/>
        {trees.map(([x,y,s],i)=><Tree key={i} x={x} y={y} s={s}/>)}
        {stones.map(([x,y],i)=><Rock key={i} x={x} y={y}/>)}
        <g>{cells.map(c=>{
          const k=keyOf(c.q,c.r),city=cityAt(c.q,c.r),active=hover===k,blocked=c.terrain!=='grass';
          const fill=city?'rgba(126,91,39,.62)':c.terrain==='water'?'rgba(24,111,143,.46)':c.terrain==='rock'?'rgba(75,76,67,.62)':c.terrain==='castle'?'rgba(139,102,47,.55)':'rgba(26,55,27,.20)';
          return <g key={k} className={`wm-hex ${blocked?'blocked':'buildable'} ${city?'occupied':''} ${active?'hovered':''}`} onMouseEnter={()=>setHover(k)} onMouseLeave={()=>setHover(null)} onClick={()=>clickCell(c)} role="button" tabIndex={0} aria-label={`Ячейка ${c.q}, ${c.r}`} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();clickCell(c);}}}>
            <polygon points={points(c.x,c.y)} fill={fill} stroke={active?'#f5d76e':'rgba(231,220,174,.48)'} strokeWidth={active?3.5:1.2} filter={active?'url(#wm-glow)':undefined}/>
            {c.terrain==='water'&&<path d={`M${c.x-15} ${c.y}q15-9 30 0`} fill="none" stroke="#9be4e6" strokeWidth="2"/>}
            {c.terrain==='rock'&&<g transform={`translate(${c.x} ${c.y}) scale(.55)`}><Rock x={0} y={0}/></g>}
            {c.terrain==='castle'&&<text x={c.x} y={c.y+5} textAnchor="middle" fontSize="18">♜</text>}
            {city&&<g pointerEvents="none"><text x={c.x} y={c.y-5} textAnchor="middle" fontSize="25">🏰</text><text x={c.x} y={c.y+20} textAnchor="middle" className="wm-city-label">{city.name}</text></g>}
            {!city&&!blocked&&active&&<text x={c.x} y={c.y+5} textAnchor="middle" className="wm-build-hint">+</text>}
          </g>;
        })}</g>
        <Castle/>
        <g transform="translate(1310 110)"><circle r="30" fill="#18251c" stroke="#c9a227" strokeWidth="2"/><path d="M0-22L7 0 0 22-7 0Z" fill="#d7b34b"/><text y="-38" textAnchor="middle" fill="#f3d987">N</text></g>
      </svg>
    </div>
    <footer className="wm-bottom-bar"><div className="wm-bottom-title"><span>♛</span><div><strong>Земли Светлой Короны</strong><small>Карта королевства · 9 × 7 ячеек</small></div></div><div className="wm-city-count">Основано городов: <strong>{cities.length}</strong></div></footer>
    {notice&&<div className="wm-toast" role="status">{notice}</div>}
    {selected&&<div className="wm-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget&&!saving)setSelected(null);}}>
      <section className="wm-modal" role="dialog" aria-modal="true" aria-labelledby="wm-modal-title">
        <div className="wm-modal-emblem">♜</div><h2 id="wm-modal-title">Основание города</h2>
        <p className="wm-modal-coordinates">Координаты ячейки: <strong>q={selected.q}, r={selected.r}</strong></p>
        <label htmlFor="wm-city-name">Название города</label>
        <input id="wm-city-name" value={name} maxLength={32} autoFocus onChange={e=>setName(e.target.value.slice(0,32))} onKeyDown={e=>{if(e.key==='Enter')void createCity();if(e.key==='Escape'&&!saving)setSelected(null);}}/>
        <div className="wm-char-count">{name.length}/32</div>
        <div className="wm-modal-actions"><button className="wm-button secondary" onClick={()=>setSelected(null)} disabled={saving}>Отмена</button><button className="wm-button primary" onClick={()=>void createCity()} disabled={saving||!name.trim()}>{saving?'Сохранение…':'Основать город'}</button></div>
      </section>
    </div>}
  </main>;
}
