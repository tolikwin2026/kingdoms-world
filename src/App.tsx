
import { useEffect, useState } from 'react'
import './App.css'

type Resources = {
  gold: number
  wood: number
  stone: number
  food: number
}

type IconName =
  | 'gold' | 'wood' | 'stone' | 'food'
  | 'mine' | 'sawmill' | 'quarry' | 'farm'a

type Building = {
  id: number
  name: string
  icon: IconName
  level: number
  cost: Resources
  income: Partial<Resources>
}

const initialResources: Resources = {
  gold: 1000,
  wood: 800,
  stone: 600,
  food: 1200,
}

const initialBuildings: Building[] = [
  {
    id: 1,
    name: 'Золотая шахта',
    icon: 'mine',
    level: 1,
    cost: { gold: 150, wood: 100, stone: 80, food: 0 },
    income: { gold: 15 },
  },
  {
    id: 2,
    name: 'Лесопилка',
    icon: 'sawmill',
    level: 1,
    cost: { gold: 100, wood: 0, stone: 60, food: 0 },
    income: { wood: 15 },
  },
  {
    id: 3,
    name: 'Каменоломня',
    icon: 'quarry',
    level: 1,
    cost: { gold: 120, wood: 80, stone: 0, food: 0 },
    income: { stone: 12 },
  },
  {
    id: 4,
    name: 'Ферма',
    icon: 'farm',
    level: 1,
    cost: { gold: 100, wood: 100, stone: 40, food: 0 },
    income: { food: 20 },
  },
]

const resourceNames: Record<keyof Resources, string> = {
  gold: 'Золото',
  wood: 'Дерево',
  stone: 'Камень',
  food: 'Провиант',
}

const resourceIcons: Record<keyof Resources, IconName> = {
  gold: 'gold',
  wood: 'wood',
  stone: 'stone',
  food: 'food',
}

function GameIcon({ name }: { name: IconName }) {
  const colors: Record<IconName, string> = {
    gold: '#f5c542',
    wood: '#a66a35',
    stone: '#aeb8c5',
    food: '#83bd55',
    mine: '#d5a34a',
    sawmill: '#bd8145',
    quarry: '#9da9b8',
    farm: '#83bd55',
  }

  return (
    <span
      className={`game-icon game-icon-${name}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        minWidth: 40,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 25%, #35483a, #101b16 75%)',
        border: '2px solid #b9954b',
        boxShadow: 'inset 0 0 8px #000, 0 2px 6px #0008',
        color: colors[name],
        fontSize: 25,
        lineHeight: 1,
      }}
    >
      {name === 'gold' ? '◆' :
       name === 'wood' ? '▤' :
       name === 'stone' ? '⬟' :
       name === 'food' ? '♣' :
       name === 'mine' ? '⚒' :
       name === 'sawmill' ? '⌂' :
       name === 'quarry' ? '⛰' : '🌾'}
    </span>
  )
}

function App() {
  const [resources, setResources] = useState(initialResources)
  const [buildings, setBuildings] = useState(initialBuildings)
  const [adminOpen, setAdminOpen] = useState(false)
  const [message, setMessage] = useState('Добро пожаловать домой, правитель.')
  const [tab, setTab] = useState('kingdom')

  useEffect(() => {
    const timer = window.setInterval(() => {
      setResources(current => {
        const next = { ...current }

        buildings.forEach(building => {
          Object.entries(building.income).forEach(([key, amount]) => {
            const resource = key as keyof Resources
            next[resource] += (amount || 0) * building.level
          })
        })

        return next
      })
    }, 5000)

    return () => window.clearInterval(timer)
  }, [buildings])

  function build(id: number) {
    const building = buildings.find(item => item.id === id)
    if (!building) return

    const canAfford = Object.entries(building.cost).every(([key, amount]) => {
      return resources[key as keyof Resources] >= amount
    })

    if (!canAfford) {
      setMessage('Недостаточно ресурсов. Пополни запасы и попробуй снова.')
      return
    }

    setResources(current => {
      const next = { ...current }

      Object.entries(building.cost).forEach(([key, amount]) => {
        const resource = key as keyof Resources
        next[resource] -= amount
      })

      return next
    })

    setBuildings(current =>
      current.map(item =>
        item.id === id ? { ...item, level: item.level + 1 } : item
      )
    )

    setMessage(`${building.name}: новый уровень достигнут!`)
  }

  function addResource(resource: keyof Resources, amount: number) {
    setResources(current => ({
      ...current,
      [resource]: current[resource] + amount,
    }))

    setMessage(`Добавлено: ${amount} — ${resourceNames[resource].toLowerCase()}.`)
  }

  function formatNumber(value: number) {
    return Math.floor(value).toLocaleString('ru-RU')
  }

  return (
    <div className="game">
      <header className="topbar">
        <div className="brand">
          <div className="brand-emblem">♜</div>
          <div className="brand-copy">
            <strong>KINGDOMS WORLD</strong>
            <small>ЛЕГЕНДА НАЧИНАЕТСЯ ЗДЕСЬ</small>
          </div>
        </div>

        <div className="player">
          <div className="player-crown">♛</div>
          <div>
            <strong>Правитель</strong>
            <small>Владыка новых земель</small>
          </div>
        </div>
      </header>

      <section className="resource-bar">
        {(Object.keys(resources) as (keyof Resources)[]).map(key => (
          <div className={`resource resource-${key}`} key={key}>
            <span className="resource-icon">
              <GameIcon name={resourceIcons[key]} />
            </span>
            <div className="resource-info">
              <small>{resourceNames[key]}</small>
              <strong>{formatNumber(resources[key])}</strong>
            </div>
          </div>
        ))}
      </section>

      <nav className="navigation">
        <button
          onClick={() => setTab('kingdom')}
          className={tab === 'kingdom' ? 'active' : ''}
        >
          <span>♜</span> Королевство
        </button>

        <button
          onClick={() => setTab('buildings')}
          className={tab === 'buildings' ? 'active' : ''}
        >
          <span>⚒</span> Развитие
        </button>

        <button
          onClick={() => setTab('map')}
          className={tab === 'map' ? 'active' : ''}
        >
          <span>✧</span> Карта мира
        </button>

        <button
          onClick={() => setAdminOpen(!adminOpen)}
          className="admin-button"
        >
          ⚙ Администратор
        </button>
      </nav>

      <main className="main">
        <section className="welcome">
          <div>
            <span className="eyebrow">ВАШЕ ВЕЛИЧЕСТВО</span>
            <h1>Королевство Светлой Короны</h1>
            <p>{message}</p>
          </div>

          <div className="level">
            <span>✦</span>
            Уровень 1
          </div>
        </section>

        {tab === 'kingdom' && (
          <>
            <section className="hero-castle">
              <div className="hero-overlay" />

              <div className="castle-content">
                <span className="castle-label">✦ СТОЛИЦА ВАШИХ ВЛАДЕНИЙ ✦</span>
                <h2>Эльдорас</h2>
                <p>Земля древних королей и великих легенд</p>

                <div className="castle-stats">
                  <div><strong>100</strong><small>Защита</small></div>
                  <div><strong>50</strong><small>Жители</small></div>
                  <div><strong>1</strong><small>Уровень замка</small></div>
                </div>
              </div>

              <div className="hero-caption">СТОЛИЦА СВЕТЛОЙ КОРОНЫ</div>
            </section>

            <section className="section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">ЭКОНОМИКА КОРОЛЕВСТВА</span>
                  <h2>Ваши владения</h2>
                </div>

                <span className="section-note">Производство каждые 5 секунд</span>
              </div>

              <div className="building-grid">
                {buildings.map(building => (
                  <article className="building" key={building.id}>
                    <div className="building-top">
                      <div className="building-icon">
                        <GameIcon name={building.icon} />
                      </div>
                      <span className="building-level">УР. {building.level}</span>
                    </div>

                    <h3>{building.name}</h3>

                    <p className="building-description">
                      Производство ресурсов
                    </p>

                    <div className="production">
                      {Object.entries(building.income).map(([key, amount]) => (
                        <span key={key}>
                          <GameIcon name={resourceIcons[key as keyof Resources]} />
                          {' '}+{amount! * building.level}
                        </span>
                      ))}
                      <small>за 5 сек.</small>
                    </div>

                    <button onClick={() => build(building.id)}>
                      Улучшить здание <span>✦</span>
                    </button>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {tab === 'buildings' && (
          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">РАЗВИТИЕ И МОГУЩЕСТВО</span>
                <h2>Строительство</h2>
              </div>
            </div>

            <p className="description">
              Развивайте свои владения, увеличивайте производство и укрепляйте державу.
            </p>

            <div className="building-grid">
              {buildings.map(building => (
                <article className="building" key={building.id}>
                  <div className="building-top">
                    <div className="building-icon">
                      <GameIcon name={building.icon} />
                    </div>
                    <span className="building-level">УР. {building.level}</span>
                  </div>

                  <h3>{building.name}</h3>
                  <p>Текущий уровень: {building.level}</p>

                  <small className="cost-title">Стоимость улучшения</small>

                  <div className="cost">
                    {Object.entries(building.cost)
                      .filter(([, amount]) => amount > 0)
                      .map(([key, amount]) => (
                        <span key={key}>
                          <GameIcon name={resourceIcons[key as keyof Resources]} />
                          {' '}{amount}
                        </span>
                      ))}
                  </div>

                  <button onClick={() => build(building.id)}>
                    Построить / улучшить
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === 'map' && (
          <section className="map-panel">
            <span className="eyebrow">ИССЛЕДУЙТЕ НЕИЗВЕДАННОЕ</span>
            <h2>Земли Светлой Короны</h2>
            <p>Ваши владения — лишь начало великой истории.</p>

            <div className="map">
              <div className="map-tile forest">🌲</div>
              <div className="map-tile forest">🌳</div>
              <div className="map-tile mountain">⛰️</div>
              <div className="map-tile field">🌾</div>
              <div className="map-tile capital">🏰</div>
              <div className="map-tile forest">🌲</div>
              <div className="map-tile water">🌊</div>
              <div className="map-tile forest">🌳</div>
              <div className="map-tile mountain">⛰️</div>
            </div>

            <p className="map-note">
              Новые земли, владения и территории появятся в следующих главах.
            </p>
          </section>
        )}

        {adminOpen && (
          <section className="admin-panel">
            <span className="eyebrow">УПРАВЛЕНИЕ ИГРОЙ</span>
            <h2>Панель администратора</h2>

            <p className="warning">
              Демонстрационный режим. Панель пока не защищена паролем и доступна
              любому посетителю сайта. Настоящую защиту настроим отдельно.
            </p>

            <h3>Добавить ресурсы</h3>

            <div className="admin-actions">
              {(Object.keys(resources) as (keyof Resources)[]).map(key => (
                <button key={key} onClick={() => addResource(key, 1000)}>
                  +1000 <GameIcon name={resourceIcons[key]} /> {resourceNames[key]}
                </button>
              ))}
            </div>

            <button className="close-admin" onClick={() => setAdminOpen(false)}>
              Закрыть панель
            </button>
          </section>
        )}
      </main>

      <footer>
        <span>♜ KINGDOMS WORLD</span>
        <span>Твой мир. Твоя история. Твоё королевство.</span>
      </footer>
    </div>
  )
}

export default App
{/* ===== СРЕДНЕВЕКОВЫЕ СТИЛИ ===== */}
<style>{`
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=MedievalSharp&display=swap');

  /* Фон и шрифт всей игры */
  body, #root {
    font-family: 'Cinzel', serif;
    background:
      radial-gradient(circle at 20% 10%, rgba(212,175,55,0.10), transparent 40%),
      radial-gradient(circle at 80% 90%, rgba(212,175,55,0.08), transparent 40%),
      linear-gradient(160deg, #1a1410 0%, #2a1f16 50%, #1a1410 100%);
    background-attachment: fixed;
    color: #f5e6c8;
    min-height: 100vh;
  }

  /* Заголовки — «средневековый» шрифт */
  h1, h2, h3 {
    font-family: 'MedievalSharp', 'Cinzel', serif;
    letter-spacing: 0.5px;
    text-shadow: 0 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(212,175,55,0.25);
    color: #f4d77a;
  }

  /* Золотые рамки для карточек */
  .card, [class*="card"], [class*="Card"] {
    background: linear-gradient(145deg, rgba(60,45,30,0.95), rgba(35,25,18,0.95)) !important;
    border: 1px solid rgba(212,175,55,0.35) !important;
    border-radius: 14px !important;
    box-shadow:
      0 8px 24px rgba(0,0,0,0.55),
      inset 0 1px 0 rgba(255,220,150,0.12) !important;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  }

  .card:hover, [class*="card"]:hover, [class*="Card"]:hover {
    transform: translateY(-3px);
    border-color: rgba(212,175,55,0.7) !important;
    box-shadow:
      0 12px 32px rgba(0,0,0,0.65),
      0 0 24px rgba(212,175,55,0.20),
      inset 0 1px 0 rgba(255,220,150,0.2) !important;
  }

  /* Кнопки — золотые, в средневековом стиле */
  button {
    font-family: 'Cinzel', serif;
    background: linear-gradient(180deg, #6b4f1d 0%, #3d2c0f 100%) !important;
    border: 1px solid #b8963f !important;
    color: #f8e3a0 !important;
    border-radius: 8px !important;
    text-shadow: 0 1px 2px rgba(0,0,0,0.7);
    transition: all 0.2s ease;
    cursor: pointer;
    box-shadow: inset 0 1px 0 rgba(255,225,150,0.25), 0 3px 8px rgba(0,0,0,0.4);
  }

  button:hover:not(:disabled) {
    background: linear-gradient(180deg, #8a6a26 0%, #4f3912 100%) !important;
    border-color: #f0d77a !important;
    box-shadow: inset 0 1px 0 rgba(255,240,180,0.35), 0 0 18px rgba(212,175,55,0.45);
    transform: translateY(-1px);
  }

  button:active:not(:disabled) {
    transform: translateY(1px);
    box-shadow: inset 0 2px 6px rgba(0,0,0,0.6);
  }

  button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    filter: grayscale(0.5);
  }

  /* Панель правителя / топ-бар */
  header, [class*="header"], [class*="Header"], [class*="topbar"] {
    background: linear-gradient(180deg, rgba(30,22,14,0.95), rgba(20,14,9,0.95)) !important;
    border-bottom: 1px solid rgba(212,175,55,0.35) !important;
    box-shadow: 0 4px 20px rgba(0,0,0,0.6);
  }

  /* Значки ресурсов — золотые */
  [class*="resource"] span, [class*="Resource"] span {
    color: #f4d77a;
  }

  /* Плавное появление */
  * {
    animation-fill-mode: both;
  }

  /* Скроллбар в средневековом стиле */
  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-track { background: #1a1410; }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #6b4f1d, #3d2c0f);
    border-radius: 6px;
    border: 1px solid rgba(212,175,55,0.3);
  }
  ::-webkit-scrollbar-thumb:hover { background: #8a6a26; }

  /* Неоновая подсветка для важных надписей */
  [class*="title"], [class*="Title"] {
    letter-spacing: 1px;
  }
`}</style>
