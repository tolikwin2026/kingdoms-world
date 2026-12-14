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
};

// ============ ЗАСТАВКА ============
function SplashScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      width: '100vw',
      height: '100vh',
      background: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Georgia, serif',
      color: '#f0e6d2',
      overflow: 'hidden',
      zIndex: 9999,
    }}>
      {/* Картинка на весь экран */}
      <img
        src="https://images.openai.com/static-rsc-4/525jliAVD35ByVHnyxph8SDtfFHBmQc9kV3avfcTBR01dkk1sGZuRPeIn8nCuEabNCNHNUx9obOgDqIwCCYwaLzcJPXqHMpXz_X_UkmS7utTnaA-avf4vJtUOMAl2QHSjCPv8BaxqusX86r1y5Av1URNKeRl4HkaUnIL13bd2__mj7zs6A1wQiDYlMpBwV04?purpose=fullsize"
        alt="Королевство"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Затемнение по краям для читаемости текста */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background:
          'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.85) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Название — компактная плашка сверху, НЕ закрывает замок */}
      <div style={{
        position: 'absolute',
        top: '8%',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '10px 32px',
        borderRadius: 40,
        background: 'rgba(20, 35, 20, 0.85)',
        border: '2px solid #e8c547',
        boxShadow: '0 0 30px rgba(232,197,71,0.5)',
        textAlign: 'center',
        backdropFilter: 'blur(4px)',
      }}>
        <div style={{
          fontSize: 'clamp(16px, 2.2vw, 24px)',
          letterSpacing: '0.08em',
          color: '#e8c547',
          fontWeight: 700,
          textShadow: '0 2px 8px rgba(0,0,0,0.9)',
          whiteSpace: 'nowrap',
        }}>
          Королевство Светлой Короны
        </div>
        <div style={{
          marginTop: 2,
          fontSize: 10,
          letterSpacing: '0.35em',
          color: '#b8a888',
        }}>
          ЛЕГЕНДА НАЧИНАЕТСЯ ЗДЕСЬ
        </div>
      </div>

      {/* Кнопка входа внизу */}
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
      }}>
        <button
          onClick={onEnter}
          style={{
            padding: '14px 44px',
            fontSize: 16,
            letterSpacing: '0.12em',
            fontFamily: 'Georgia, serif',
            fontWeight: 700,
            background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
            color: '#1a1410',
            border: '2px solid #c9a227',
            borderRadius: 8,
            cursor: 'pointer',
            boxShadow: '0 6px 30px rgba(232,197,71,0.6)',
          }}
        >
          ⚔ ВОЙТИ В КОРОЛЕВСТВО ⚔
        </button>
        <div style={{
          fontSize: 11,
          letterSpacing: '0.3em',
          color: '#c8b898',
          textShadow: '0 1px 4px rgba(0,0,0,0.9)',
        }}>
          ВОЕННО-ЭКОНОМИЧЕСКАЯ ОНЛАЙН СТРАТЕГИЯ
        </div>
      </div>
    </div>
  );
}

// ============ ГЛАВНЫЙ КОМПОНЕНТ ============
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const rulerName = 'Владыка новых земель';

  const [resources, setResources] = useState<Resources>({
    gold: 1000,
    wood: 800,
    stone: 600,
    food: 1200,
  });

  const [buildings, setBuildings] = useState<Record<BuildingKey, Building>>({
    mine: {
      name: 'Золотая шахта', level: 1, icon: '⚒',
      production: { resource: 'gold', amount: 15 },
      upgradeCost: { gold: 200, wood: 100, stone: 50, food: 0 },
    },
    sawmill: {
      name: 'Лесопилка', level: 1, icon: '⌂',
      production: { resource: 'wood', amount: 15 },
      upgradeCost: { gold: 150, wood: 50, stone: 80, food: 0 },
    },
    quarry: {
      name: 'Каменоломня', level: 1, icon: '⛰',
      production: { resource: 'stone', amount: 12 },
      upgradeCost: { gold: 180, wood: 120, stone: 40, food: 0 },
    },
    farm: {
      name: 'Ферма', level: 1, icon: '🌾',
      production: { resource: 'food', amount: 20 },
      upgradeCost: { gold: 120, wood: 100, stone: 30, food: 0 },
    },
  });

  // Производство каждые 5 секунд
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

  // ============ ЗАСТАВКА ============
  if (showSplash) {
    return <SplashScreen onEnter={() => setShowSplash(false)} />;
  }

  // ============ ОСНОВНАЯ ИГРА ============
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at 50% 0%, #2a1f14 0%, #120d08 60%)',
      color: '#f0e6d2',
      fontFamily: 'Georgia, "Times New Roman", serif',
      padding: '20px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Шапка */}
        <header style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: 16,
          marginBottom: 24,
        }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.3em', color: '#a89878' }}>
              ♜ KINGDOMS WORLD
            </div>
            <h1 style={{
              margin: '4px 0 0', fontSize: 28, color: '#e8c547',
              letterSpacing: '0.05em',
            }}>
              Королевство Светлой Короны
            </h1>
            <div style={{ fontSize: 14, color: '#a89878', marginTop: 4 }}>
              Правитель: {rulerName}
            </div>
          </div>
        </header>

        {/* Ресурсы */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 12, marginBottom: 24,
        }}>
          {[
            { icon: '◆', label: 'Золото', value: resources.gold, color: '#e8c547' },
            { icon: '▤', label: 'Дерево', value: resources.wood, color: '#c89b6a' },
            { icon: '⬟', label: 'Камень', value: resources.stone, color: '#9a9a9a' },
            { icon: '♣', label: 'Провиант', value: resources.food, color: '#6ba368' },
          ].map(({ icon, label, value, color }) => (
            <div key={label} style={{
              background: 'linear-gradient(160deg, #2a1f14, #1e1610)',
              border: '2px solid #c9a227', borderRadius: 12,
              padding: '12px 16px', display: 'flex',
              alignItems: 'center', gap: 12,
            }}>
              <div style={{ fontSize: 26, color }}>{icon}</div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#e8c547' }}>
                  {value.toLocaleString('ru-RU')}
                </div>
                <div style={{ fontSize: 12, color: '#a89878' }}>{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Столица */}
        <div style={{
          background: 'linear-gradient(160deg, #2a1f14, #1e1610)',
          border: '2px solid #c9a227', borderRadius: 14,
          padding: 24, marginBottom: 24,
        }}>
          <div style={{ fontSize: 12, letterSpacing: '0.3em', color: '#a89878', textAlign: 'center' }}>
            ✦ СТОЛИЦА ВАШИХ ВЛАДЕНИЙ ✦
          </div>
          <h2 style={{
            textAlign: 'center', fontSize: 32, color: '#e8c547',
            margin: '8px 0 4px',
          }}>
            Эльдорас
          </h2>
          <div style={{ textAlign: 'center', fontSize: 14, color: '#a89878', marginBottom: 20 }}>
            Земля древних королей и великих легенд
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16, maxWidth: 600, margin: '0 auto',
          }}>
            {[
              { label: 'Защита', value: 100 },
              { label: 'Жители', value: 50 },
              { label: 'Уровень замка', value: 1 },
            ].map(({ label, value }) => (
              <div key={label} style={{
                background: '#1a1410', border: '1px solid #4a3a26',
                borderRadius: 10, padding: 12, textAlign: 'center',
              }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#e8c547' }}>{value}</div>
                <div style={{ fontSize: 12, color: '#a89878' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Здания */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, letterSpacing: '0.3em', color: '#a89878', marginBottom: 12 }}>
            ЭКОНОМИКА КОРОЛЕВСТВА · Производство каждые 5 секунд
          </div>
          <h3 style={{ fontSize: 20, color: '#e8c547', marginBottom: 16 }}>
            Ваши владения
          </h3>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 16,
          }}>
            {(Object.keys(buildings) as BuildingKey[]).map(key => {
              const b = buildings[key];
              const can = canUpgrade(b);
              return (
                <div key={key} style={{
                  background: 'linear-gradient(160deg, #2a1f14, #1e1610)',
                  border: '2px solid #c9a227', borderRadius: 14,
                  padding: 18,
                  boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{
                      width: 50, height: 50, borderRadius: 10,
                      background: 'radial-gradient(circle, #3a2c1e, #1a1410)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 26, border: '1px solid #4a3a26',
                    }}>
                      {b.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#e8c547' }}>
                        {b.name}
                      </div>
                      <div style={{ fontSize: 12, color: '#a89878' }}>
                        УР. {b.level}
                      </div>
                    </div>
                  </div>

                  <div style={{
                    background: '#1a1410', borderRadius: 8, padding: 10,
                    fontSize: 14, color: '#f0e6d2', marginBottom: 12,
                  }}>
                    +{b.production.amount} {b.production.resource} за 5 сек.
                  </div>

                  <div style={{
                    background: '#1a1410', borderRadius: 8, padding: 10,
                    fontSize: 12, color: '#a89878', marginBottom: 12,
                  }}>
                    Стоимость улучшения:<br />
                    ◆ {b.upgradeCost.gold} · ▤ {b.upgradeCost.wood} · ⬟ {b.upgradeCost.stone}
                  </div>

                  <button
                    onClick={() => upgradeBuilding(key)}
                    disabled={!can}
                    style={{
                      width: '100%', padding: '10px 0',
                      background: can
                        ? 'linear-gradient(180deg, #f5d76e, #b8860b)'
                        : '#3a2c1e',
                      color: can ? '#1a1410' : '#7a6a4a',
                      border: '1px solid #c9a227',
                      borderRadius: 8,
                      fontFamily: 'Georgia, serif',
                      fontSize: 14, fontWeight: 700,
                      cursor: can ? 'pointer' : 'not-allowed',
                    }}
                  >
                    УЛУЧШИТЬ
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Карта мира */}
        <div style={{
          background: 'linear-gradient(160deg, #2a1f14, #1e1610)',
          border: '2px solid #c9a227', borderRadius: 14,
          padding: 24,
        }}>
          <div style={{ fontSize: 12, letterSpacing: '0.3em', color: '#a89878', marginBottom: 12 }}>
            КАРТА МИРА
          </div>
          <h3 style={{ fontSize: 20, color: '#e8c547', marginBottom: 16 }}>
            Земли вокруг Эльдораса
          </h3>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 12,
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
                padding: 14, minHeight: 90,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
              }}>
                <div style={{ fontWeight: 700, color: '#1a1410' }}>{r.name}</div>
                <div style={{ fontSize: 12, color: '#1a1410', opacity: 0.85, marginTop: 4 }}>
                  {r.owner === 'player' ? '👑 Ваше' : r.owner === 'enemy' ? '⚔️ Враг' : '🕊️ Нейтрал'}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
