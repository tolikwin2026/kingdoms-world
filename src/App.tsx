
import { useEffect, useState } from 'react'
import './App.css'

type Resources = {
  gold: number
  wood: number
  stone: number
  food: number
}

type Building = {
  id: number
  name: string
  icon: string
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
    icon: '⛏️',
    level: 1,
    cost: { gold: 150, wood: 100, stone: 80, food: 0 },
    income: { gold: 15 },
  },
  {
    id: 2,
    name: 'Лесопилка',
    icon: '🪓',
    level: 1,
    cost: { gold: 100, wood: 0, stone: 60, food: 0 },
    income: { wood: 15 },
  },
  {
    id: 3,
    name: 'Каменоломня',
    icon: '🪨',
    level: 1,
    cost: { gold: 120, wood: 80, stone: 0, food: 0 },
    income: { stone: 12 },
  },
  {
    id: 4,
    name: 'Ферма',
    icon: '🌾',
    level: 1,
    cost: { gold: 100, wood: 100, stone: 40, food: 0 },
    income: { food: 20 },
  },
]

const resourceNames: Record<keyof Resources, string> = {
  gold: 'Золото',
  wood: 'Дерево',
  stone: 'Камень',
  food: 'Еда',
}

const resourceIcons: Record<keyof Resources, string> = {
  gold: '🪙',
  wood: '🪵',
  stone: '🪨',
  food: '🌾',
}

function App() {
  const [resources, setResources] = useState(initialResources)
  const [buildings, setBuildings] = useState(initialBuildings)
  const [adminOpen, setAdminOpen] = useState(false)
  const [message, setMessage] = useState('Добро пожаловать, правитель!')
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
      setMessage('Недостаточно ресурсов для улучшения!')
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

    setMessage(`${building.name}: уровень повышен!`)
  }

  function addResource(resource: keyof Resources, amount: number) {
    setResources(current => ({
      ...current,
      [resource]: current[resource] + amount,
    }))
    setMessage(`Администратор добавил ${amount} ${resourceNames[resource].toLowerCase()}.`)
  }

  return (
    <div className="game">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">♜</span>
          <div>
            <strong>KINGDOMS WORLD</strong>
            <small>МИР КОРОЛЕВСТВ</small>
          </div>
        </div>

        <div className="player">
          <span>👑</span>
          <div>
            <strong>Правитель</strong>
            <small>Уровень 1</small>
          </div>
        </div>
      </header>

      <section className="resources">
        {(Object.keys(resources) as (keyof Resources)[]).map(key => (
          <div className="resource" key={key}>
            <span>{resourceIcons[key]}</span>
            <div>
              <small>{resourceNames[key]}</small>
              <strong>{Math.floor(resources[key]).toLocaleString('ru-RU')}</strong>
            </div>
          </div>
        ))}
      </section>

      <nav className="navigation">
        <button onClick={() => setTab('kingdom')} className={tab === 'kingdom' ? 'active' : ''}>
          🏰 Королевство
        </button>
        <button onClick={() => setTab('buildings')} className={tab === 'buildings' ? 'active' : ''}>
          🏗️ Строительство
        </button>
        <button onClick={() => setTab('map')} className={tab === 'map' ? 'active' : ''}>
          🗺️ Карта мира
        </button>
        <button onClick={() => setAdminOpen(!adminOpen)} className="admin-button">
          ⚙️ Администратор
        </button>
      </nav>

      <main className="main">
        <div className="welcome">
          <div>
            <span className="eyebrow">ВАШЕ ВЛАДЕНИЕ</span>
            <h1>Королевство Светлой Короны</h1>
            <p>{message}</p>
          </div>
          <div className="level">⭐ Уровень 1</div>
        </div>

        {tab === 'kingdom' && (
          <>
            <section className="castle">
              <div className="castle-content">
                <span className="castle-label">СТОЛИЦА КОРОЛЕВСТВА</span>
                <div className="castle-art">🏰</div>
                <h2>Главный замок</h2>
                <p>Сердце твоего королевства</p>
                <div className="castle-stats">
                  <span>🛡️ Защита: 100</span>
                  <span>👥 Жители: 50</span>
                  <span>⭐ Уровень: 1</span>
                </div>
              </div>
            </section>

            <section className="section">
              <h2>Твои владения</h2>
              <div className="building-grid">
                {buildings.map(building => (
                  <article className="building" key={building.id}>
                    <div className="building-icon">{building.icon}</div>
                    <h3>{building.name}</h3>
                    <p>Уровень {building.level}</p>
                    <small>
                      Производство: {Object.entries(building.income)
                        .map(([key, amount]) => `${resourceIcons[key as keyof Resources]} ${amount! * building.level}`)
                        .join(' ')} за 5 сек.
                    </small>
                    <button onClick={() => build(building.id)}>
                      Улучшить
                    </button>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {tab === 'buildings' && (
          <section className="section">
            <h2>Строительство и развитие</h2>
            <p className="description">Развивай производство и укрепляй своё королевство.</p>
            <div className="building-grid">
              {buildings.map(building => (
                <article className="building" key={building.id}>
                  <div className="building-icon">{building.icon}</div>
                  <h3>{building.name}</h3>
                  <p>Текущий уровень: {building.level}</p>
                  <small>Стоимость улучшения:</small>
                  <div className="cost">
                    {Object.entries(building.cost)
                      .filter(([, amount]) => amount > 0)
                      .map(([key, amount]) => (
                        <span key={key}>
                          {resourceIcons[key as keyof Resources]} {amount}
                        </span>
                      ))}
                  </div>
                  <button onClick={() => build(building.id)}>Построить / улучшить</button>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === 'map' && (
          <section className="map-panel">
            <h2>Карта королевства</h2>
            <div className="map">
              <div className="map-tile">🌲</div>
              <div className="map-tile">🌳</div>
              <div className="map-tile">⛰️</div>
              <div className="map-tile">🌾</div>
              <div className="map-tile capital">🏰</div>
              <div className="map-tile">🌲</div>
              <div className="map-tile">🌊</div>
              <div className="map-tile">🌳</div>
              <div className="map-tile">⛰️</div>
            </div>
            <p>Это начало твоих земель. Новые территории добавим в следующих версиях.</p>
          </section>
        )}

        {adminOpen && (
          <section className="admin-panel">
            <h2>⚙️ Панель администратора</h2>
            <p className="warning">
              Демонстрационный режим. Пока панель не защищена паролем и доступна
              любому посетителю. Настоящую защиту настроим отдельно.
            </p>
            <h3>Добавить ресурсы</h3>
            <div className="admin-actions">
              {(Object.keys(resources) as (keyof Resources)[]).map(key => (
                <button key={key} onClick={() => addResource(key, 1000)}>
                  +1000 {resourceIcons[key]} {resourceNames[key]}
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
