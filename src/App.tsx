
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
