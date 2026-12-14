import { useState, useEffect } from 'react';

// ============ ТИПЫ ============
type Resources = {
  gold: number;
  wood: number;
  stone: number;
  food: number;
};

type BuildingKey = 'mine' | 'sawmill' | 'quarry' | 'farm';

type Building = {
  name: string;
  level: number;
  icon: string;
  production: { resource: keyof Resources; amount: number };
  upgradeCost: Resources;
  x: number; // позиция в городе (в %)
  y: number;
};

// ============ ИКОНКИ ============
function GoldIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="#e8c547" stroke="#8a6d1a" strokeWidth="2" />
      <circle cx="12" cy="12" r="5" fill="#f5d76e" />
      <circle cx="12" cy="12" r="2" fill="#8a6d1a" />
    </svg>
  );
}

function WoodIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="8" width="18" height="8" rx="4" fill="#8b5a2b" stroke="#5a3a1a" strokeWidth="2" />
      <ellipse cx="6" cy="12" rx="2" ry="4" fill="#c89b6a" />
      <ellipse cx="6" cy="12" rx="1" ry="2" fill="#5a3a1a" />
    </svg>
  );
}

function StoneIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 18 L8 6 L16 4 L20 14 L14 20 Z" fill="#9a9a9a" stroke="#5a5a5a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 6 L10 12 L14 20" stroke="#6a6a6a" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function FoodIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 18 Q5 8 12 6 Q19 8 19 18" fill="#d9a441" stroke="#8a6d1a" strokeWidth="2" />
      <path d="M12 6 V18 M8 10 Q12 8 16 10 M7 14 Q12 12 17 14" stroke="#8a6d1a" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

// ============ ЗАСТАВКА ============
function SplashScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, width: '100vw', height: '100vh',
      background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999,
    }}>
      <img
        src="/scenario-inspired-by-videogame.jpg"
        alt="Королевство"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.85) 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)',
        padding: '10px 32px', borderRadius: 40,
        background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #e8c547',
        boxShadow: '0 0 30px rgba(232,197,71,0.5)', textAlign: 'center', backdropFilter: 'blur(4px)',
      }}>
        <div style={{
          fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em',
          color: '#e8c547', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap',
        }}>
          Мир королевств
        </div>
        <div style={{ marginTop: 2, fontSize: 10, letterSpacing: '0.35em', color: '#b8a888' }}>
          ЛЕГЕНДА НАЧИНАЕТСЯ ЗДЕСЬ
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
      }}>
        <button
          onClick={onEnter}
          style={{
            padding: '14px 44px', fontSize: 16, letterSpacing: '0.12em',
            fontFamily: 'Georgia, serif', fontWeight: 700,
            background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
            color: '#1a1410', border: '2px solid #c9a227',
            borderRadius: 8, cursor: 'pointer', boxShadow: '0 6px 30px rgba(232,197,71,0.6)',
          }}
        >
          ⚔ ВОЙТИ В КОРОЛЕВСТВО ⚔
        </button>
        <div style={{
          fontSize: 11, letterSpacing: '0.3em', color: '#c8b898',
          textShadow: '0 1px 4px rgba(0,0,0,0.9)',
        }}>
          ВОЕННО-ЭКОНОМИЧЕСКАЯ ОНЛАЙН СТРАТЕГИЯ
        </div>
      </div>
    </div>
  );
}

// ============ ФОРМА ВХОДА ============
function LoginScreen({ onLogin }: { onLogin: (name: string) => void }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onLogin(name.trim());
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, width: '100vw', height: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999,
    }}>
      <img
        src="/scenario-inspired-by-videogame.jpg"
        alt="Королевство"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', filter: 'blur(3px) brightness(0.6)',
        }}
      />

      <form
        onSubmit={handleSubmit}
        style={{
          position: 'relative', zIndex: 10, width: 'min(420px, 90vw)',
          background: 'linear-gradient(180deg, rgba(40,30,18,0.95), rgba(20,14,8,0.98))',
          border: '3px solid #c9a227', borderRadius: 14, padding: '28px 26px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.85), 0 0 40px rgba(232,197,71,0.25)',
          display: 'flex', flexDirection: 'column', gap: 14,
        }}
      >
        <div style={{
          textAlign: 'center', fontSize: 22, color: '#e8c547',
          letterSpacing: '0.08em', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)',
        }}>
          Вход в королевство
        </div>
        <div style={{
          textAlign: 'center', fontSize: 11, letterSpacing: '0.3em',
          color: '#b8a888', marginBottom: 8,
        }}>
          ВЛАДЫКА, ПРЕДСТАВЬТЕСЬ
        </div>

        <label style={{ fontSize: 13, color: '#c8b898' }}>
          Имя правителя
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Владыка новых земель"
            autoFocus
            style={{
              width: '100%', marginTop: 6, padding: '10px 12px',
              background: '#1a1410', border: '1px solid #4a3a26', borderRadius: 6,
              color: '#f0e6d2', fontSize: 15, fontFamily: 'Georgia, serif', outline: 'none',
            }}
          />
        </label>

        <label style={{ fontSize: 13, color: '#c8b898' }}>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            style={{
              width: '100%', marginTop: 6, padding: '10px 12px',
              background: '#1a1410', border: '1px solid #4a3a26', borderRadius: 6,
              color: '#f0e6d2', fontSize: 15, fontFamily: 'Georgia, serif', outline: 'none',
            }}
          />
        </label>

        <button
          type="submit"
          style={{
            marginTop: 6, padding: '12px 0', fontSize: 15, letterSpacing: '0.12em',
            fontFamily: 'Georgia, serif', fontWeight: 700,
            background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
            color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8,
            cursor: 'pointer', boxShadow: '0 6px 24px rgba(232,197,71,0.5)',
          }}
        >
          ⚔ ВОЙТИ ⚔
        </button>

        <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878', marginTop: 4 }}>
          Нет аккаунта?{' '}
          <span
            style={{ color: '#e8c547', cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => alert('Регистрация скоро появится!')}
          >
            Зарегистрироваться
          </span>
        </div>
      </form>
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ============
export default function App() {
  const [stage, setStage] = useState<'splash' | 'login' | 'game'>('splash');
  const [rulerName, setRulerName] = useState('Владыка новых земель');
  const [view, setView] = useState<'city' | 'map'>('city');
  const [selected, setSelected] = useState<BuildingKey | null>(null);

  const [resources, setResources] = useState<Resources>({
    gold: 1000, wood: 800, stone: 600, food: 1200,
  });

  const [buildings, setBuildings] = useState<Record<BuildingKey, Building>>({
    mine: {
      name: 'Золотая шахта', level: 1, icon: '⚒',
      production: { resource: 'gold', amount: 15 },
      upgradeCost: { gold: 200, wood: 100, stone: 50, food: 0 },
      x: 22, y: 38,
    },
    sawmill: {
      name: 'Лесопилка', level: 1, icon: '⌂',
      production: { resource: 'wood', amount: 15 },
      upgradeCost: { gold: 150, wood: 50, stone: 80, food: 0 },
      x: 68, y: 42,
    },
    quarry: {
      name: 'Каменоломня', level: 1, icon: '⛰',
      production: { resource: 'stone', amount: 12 },
      upgradeCost: { gold: 180, wood: 120, stone: 40, food: 0 },
      x: 38, y: 68,
    },
    farm: {
      name: 'Ферма', level: 1, icon: '🌾',
      production: { resource: 'food', amount: 20 },
      upgradeCost: { gold: 120, wood: 100, stone: 30, food: 0 },
      x: 62, y: 70,
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setResources(prev => {
        const next = { ...prev };
        (Object.keys(buildings) as BuildingKey[]).forEach(key => {
          const b = buildings[key];
          next[b.production.resource] += b.production.amount;
        });
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [buildings]);

  const canUpgrade = (b: Building) => {
    return (
      resources.gold >= b.upgradeCost.gold &&
      resources.wood >= b.upgradeCost.wood &&
      resources.stone >= b.upgradeCost.stone &&
      resources.food >= b.upgradeCost.food
    );
  };

  const upgradeBuilding = (key: BuildingKey) => {
    const b = buildings[key];
    if (!canUpgrade(b)) return;
    setResources(prev => ({
      gold: prev.gold - b.upgradeCost.gold,
      wood: prev.wood - b.upgradeCost.wood,
      stone: prev.stone - b.upgradeCost.stone,
      food: prev.food - b.upgradeCost.food,
    }));
    setBuildings(prev => ({
      ...prev,
      [key]: {
        ...b,
        level: b.level + 1,
        production: { ...b.production, amount: Math.round(b.production.amount * 1.25) },
        upgradeCost: {
          gold: Math.round(b.upgradeCost.gold * 1.6),
          wood: Math.round(b.upgradeCost.wood * 1.6),
          stone: Math.round(b.upgradeCost.stone * 1.6),
          food: 0,
        },
      },
    }));
  };

  if (stage === 'splash') {
    return <SplashScreen onEnter={() => setStage('login')} />;
  }

  if (stage === 'login') {
    return (
      <LoginScreen
        onLogin={(name) => {
          setRulerName(name);
          setStage('game');
        }}
      />
    );
  }

  // ============ ГОРОД ============
  return (
    <div style={{
      position: 'relative',
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      fontFamily: 'Georgia, "Times New Roman", serif',
      color: '#f0e6d2',
      background: '#120d08',
    }}>
      {/* Фон города */}
      <img
        src="/city.jpg"
        alt="Город"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: view === 'map' ? 'blur(6px) brightness(0.4)' : 'brightness(0.85)',
          transition: 'filter 0.3s ease',
        }}
      />

      {/* Тёмный градиент сверху и снизу для читаемости */}
      <div style={{
        position: 'absolute', inset: 0,
        background:
          'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0.75) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Шапка с ресурсами */}
      <div style={{
        position: 'relative', zIndex: 5,
        display: 'flex', flexWrap: 'wrap',
        alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 24px', gap: 12,
        background: 'linear-gradient(180deg, rgba(20,14,8,0.95), rgba(20,14,8,0.6))',
        borderBottom: '2px solid #c9a227',
      }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.3em', color: '#a89878' }}>
            ♜ KINGDOMS WORLD
          </div>
          <div style={{ fontSize: 18, color: '#e8c547', fontWeight: 700 }}>
            Эльдорас
          </div>
          <div style={{ fontSize: 12, color: '#a89878' }}>
            Правитель: {rulerName}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { Icon: GoldIcon, value: resources.gold, label: 'Золото' },
            { Icon: WoodIcon, value: resources.wood, label: 'Дерево' },
            { Icon: StoneIcon, value: resources.stone, label: 'Камень' },
            { Icon: FoodIcon, value: resources.food, label: 'Провиант' },
          ].map(({ Icon, value, label }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'rgba(30,22,16,0.9)',
              border: '1px solid #c9a227', borderRadius: 10,
              padding: '6px 12px', minWidth: 120,
            }}>
              <Icon size={24} />
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#e8c547' }}>
                  {value.toLocaleString('ru-RU')}
                </div>
                <div style={{ fontSize: 10, color: '#a89878' }}>{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Основная сцена */}
      <div style={{
        position: 'relative', zIndex: 2,
        height: 'calc(100vh - 84px)',
      }}>
        {/* Иконки зданий (только в городе) */}
        {view === 'city' && (Object.keys(buildings) as BuildingKey[]).map(key => {
          const b = buildings[key];
          return (
            <button
              key={key}
              onClick={() => setSelected(key)}
              style={{
                position: 'absolute',
                left: `${b.x}%`,
                top: `${b.y}%`,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(20,14,8,0.88)',
                border: '2px solid #e8c547',
                borderRadius: 12,
                padding: '8px 14px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 10,
                boxShadow: '0 4px 20px rgba(0,0,0,0.7)',
                color: '#f0e6d2',
                fontFamily: 'Georgia, serif',
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                background: 'radial-gradient(circle, #3a2c1e, #1a1410)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, border: '1px solid #4a3a26',
              }}>
                {b.icon}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#e8c547' }}>
                  {b.name}
                </div>
                <div style={{ fontSize: 11, color: '#a89878' }}>
                  УР. {b.level}
                </div>
              </div>
            </button>
          );
        })}

        {/* Карта мира (когда включена) */}
        {view === 'map' && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: 30, overflow: 'auto',
          }}>
            <h2 style={{
              fontSize: 28, color: '#e8c547', marginBottom: 20,
              textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            }}>
              Карта мира
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 14, maxWidth: 900, width: '100%',
            }}>
              {[
                { name: 'Светлый Дол', owner: 'player', color: '#6ba368' },
                { name: 'Тёмный Лес', owner: 'neutral', color: '#3f6b3a' },
                { name: 'Каменный Кряж', owner: 'neutral', color: '#7a7a7a' },
                { name: 'Солёные Пустоши', owner: 'enemy', color: '#d9a441' },
                { name: 'Золотые Луга', owner: 'player', color: '#8a9a3a' },
                { name: 'Северные Пики', owner: 'neutral', color: '#5a6a7a' },
              ].map(r => (
                <div key={r.name} style={{
                  background: r.color, borderRadius: 10,
                  border: r.owner === 'player' ? '3px solid #e8c547' : '2px solid #4a3a26',
                  padding: 14, minHeight: 100, cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                }}>
                  <div style={{ fontWeight: 700, color: '#1a1410', fontSize: 16 }}>{r.name}</div>
                  <div style={{ fontSize: 13, color: '#1a1410', opacity: 0.9, marginTop: 6 }}>
                    {r.owner === 'player' ? '👑 Ваше' : r.owner === 'enemy' ? '⚔️ Враг' : '🕊️ Нейтрал'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Нижняя панель: кнопка карты */}
      <div style={{
        position: 'absolute', bottom: 16, left: '50%',
        transform: 'translateX(-50%)', zIndex: 10,
        display: 'flex', gap: 12,
      }}>
        <button
          onClick={() => setView(view === 'city' ? 'map' : 'city')}
          style={{
            padding: '12px 28px', fontSize: 15, letterSpacing: '0.1em',
            fontFamily: 'Georgia, serif', fontWeight: 700,
            background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
            color: '#1a1410', border: '2px solid #c9a227',
            borderRadius: 10, cursor: 'pointer',
            boxShadow: '0 6px 24px rgba(232,197,71,0.6)',
          }}
        >
          {view === 'city' ? '🗺 КАРТА МИРА' : '🏰 ВЕРНУТЬСЯ В ГОРОД'}
        </button>
      </div>

      {/* Карточка выбранного здания */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'absolute', inset: 0, zIndex: 20,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 'min(420px, 92vw)',
              background: 'linear-gradient(160deg, #2a1f14, #1e1610)',
              border: '3px solid #c9a227', borderRadius: 14,
              padding: 24,
              boxShadow: '0 20px 60px rgba(0,0,0,0.85), 0 0 40px rgba(232,197,71,0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 12,
                background: 'radial-gradient(circle, #3a2c1e, #1a1410)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, border: '1px solid #4a3a26',
              }}>
                {buildings[selected].icon}
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#e8c547' }}>
                  {buildings[selected].name}
                </div>
                <div style={{ fontSize: 13, color: '#a89878' }}>
                  Уровень {buildings[selected].level}
                </div>
              </div>
            </div>

            <div style={{
              background: '#1a1410', borderRadius: 8, padding: 12,
              fontSize: 14, color: '#f0e6d2', marginBottom: 12,
            }}>
              Производство: +{buildings[selected].production.amount}{' '}
              {buildings[selected].production.resource} за 5 сек.
            </div>

            <div style={{
              background: '#1a1410', borderRadius: 8, padding: 12,
              fontSize: 13, color: '#a89878', marginBottom: 16,
            }}>
              Стоимость улучшения:<br />
              ◆ {buildings[selected].upgradeCost.gold} · ▤ {buildings[selected].upgradeCost.wood} · ⬟ {buildings[selected].upgradeCost.stone}
            </div>

            <button
              onClick={() => upgradeBuilding(selected)}
              disabled={!canUpgrade(buildings[selected])}
              style={{
                width: '100%', padding: '12px 0',
                background: canUpgrade(buildings[selected])
                  ? 'linear-gradient(180deg, #f5d76e, #b8860b)'
                  : '#3a2c1e',
                color: canUpgrade(buildings[selected]) ? '#1a1410' : '#7a6a4a',
                border: '1px solid #c9a227', borderRadius: 8,
                fontFamily: 'Georgia, serif', fontSize: 15, fontWeight: 700,
                cursor: canUpgrade(buildings[selected]) ? 'pointer' : 'not-allowed',
              }}
            >
              УЛУЧШИТЬ
            </button>

            <button
              onClick={() => setSelected(null)}
              style={{
                width: '100%', marginTop: 10, padding: '8px 0',
                background: 'transparent', color: '#a89878',
                border: '1px solid #4a3a26', borderRadius: 8,
                fontFamily: 'Georgia, serif', fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
