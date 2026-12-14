Отлично! Теперь я вижу **весь ваш код целиком**. Спасибо — это всё меняет.

Я нашёл **две причины** проблемы на скриншоте:

1. **Опечатка в коде** (строка 13): `| 'farm'a` — лишняя буква `a`. Из-за неё TypeScript может ругаться, но главное — не в ней.
2. **Главная причина пустой правой части**: стили `body` и `#root` я вставлял **после `export default App`** — внутри блока `<style>{...}</style>`, который находится **вне компонента**. React такой JSX в конце файла просто **не рендерит**, потому что после `export default App` компонент уже закончился. Поэтому стили применились частично (через `App.css`), а новые — нет.
3. А зебры — это фон из вашего `App.css` (там, скорее всего, ссылка на картинку с зебрами).

---

## Что я сделал

Я **переписал весь файл `App.tsx` целиком**:
- ✅ Исправил опечатку `'farm'a` → `'farm'`
- ✅ Встроил **все стили прямо внутрь компонента** (в тег `<style>` внутри `return`) — теперь они точно применятся
- ✅ Заменил значки ресурсов на красивые эмодзи: 🪙 🪵 🪨 🌾
- ✅ Убрал зебр — поставил **стилизованный замок** (CSS-фон с градиентом, без внешних картинок)
- ✅ Сделал красивые карточки зданий: иконка, уровень, производство, кнопка
- ✅ Улучшил карту мира (сетка 3×3 с рамкой)
- ✅ Добавил анимации появления и свечение при наведении
- ✅ Растянул игру на **всю ширину экрана** — правой пустой части больше не будет

---

## 📋 ГОТОВЫЙ КОД — скопируйте целиком

**Как вставить (пошагово):**

1. Откройте https://github.com/tolikwin2026/kingdoms-world/blob/main/src/App.tsx
2. Нажмите **карандаш** (Edit this file)
3. Нажмите **Ctrl+A** (выделить всё) → **Delete** (удалить)
4. Скопируйте **весь код ниже** и вставьте (**Ctrl+V**)
5. Внизу напишите: `Полное обновление App.tsx — стили, значки, карточки`
6. Нажмите **Commit changes**
7. Подождите 1–2 минуты → откройте сайт → **Ctrl+F5**

```tsx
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
  | 'mine' | 'sawmill' | 'quarry' | 'farm'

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
    wood: '#c98a4b',
    stone: '#b8c4d4',
    food: '#8fd45c',
    mine: '#f0b84a',
    sawmill: '#c98a4b',
    quarry: '#a8b4c4',
    farm: '#8fd45c',
  }

  const emoji: Record<IconName, string> = {
    gold: '🪙',
    wood: '🪵',
    stone: '🪨',
    food: '🌾',
    mine: '⛏️',
    sawmill: '🪚',
    quarry: '⛰️',
    farm: '🌾',
  }

  return (
    <span
      className={`game-icon game-icon-${name}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 42,
        height: 42,
        minWidth: 42,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 25%, #3a2d1c, #120d08 78%)',
        border: `2px solid ${colors[name]}`,
        boxShadow: `inset 0 0 10px #000, 0 0 14px ${colors[name]}55, 0 2px 6px #000a`,
        fontSize: 22,
        lineHeight: 1,
      }}
    >
      {emoji[name]}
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
      {/* ===== СРЕДНЕВЕКОВЫЕ СТИЛИ (внутри компонента) ===== */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=MedievalSharp&display=swap');

        html, body, #root {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          min-height: 100vh;
          font-family: 'Cinzel', serif;
          background:
            radial-gradient(circle at 20% 10%, rgba(212,175,55,0.10), transparent 40%),
            radial-gradient(circle at 80% 90%, rgba(212,175,55,0.08), transparent 40%),
            linear-gradient(160deg, #1a1410 0%, #2a1f16 50%, #1a1410 100%);
          background-attachment: fixed;
          color: #f5e6c8;
          overflow-x: hidden;
        }

        .game {
          width: 100%;
          max-width: 100%;
          min-height: 100vh;
          margin: 0;
          padding: 0;
        }

        h1, h2, h3 {
          font-family: 'MedievalSharp', 'Cinzel', serif;
          letter-spacing: 0.5px;
          text-shadow: 0 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(212,175,55,0.25);
          color: #f4d77a;
        }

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
          padding: 10px 16px;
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

        /* Топбар */
        .topbar {
          width: 100%;
          box-sizing: border-box;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 28px;
          background: linear-gradient(180deg, rgba(30,22,14,0.95), rgba(20,14,9,0.95));
          border-bottom: 1px solid rgba(212,175,55,0.35);
          box-shadow: 0 4px 20px rgba(0,0,0,0.6);
        }

        .brand, .player {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-emblem, .player-crown {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: 2px solid #b9954b;
          background: radial-gradient(circle at 35% 25%, #3a2d1c, #120d08 78%);
          color: #f4d77a;
          font-size: 22px;
          box-shadow: inset 0 0 10px #000, 0 0 14px rgba(212,175,55,0.3);
        }

        .brand-copy strong, .player strong {
          display: block;
          color: #f4d77a;
          letter-spacing: 1px;
        }

        .brand-copy small, .player small {
          display: block;
          color: #b7a887;
          font-size: 11px;
          letter-spacing: 0.5px;
        }

        /* Ресурсная панель */
        .resource-bar {
          width: 100%;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          padding: 18px 28px;
        }

        .resource {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: linear-gradient(145deg, rgba(60,45,30,0.95), rgba(35,25,18,0.95));
          border: 1px solid rgba(212,175,55,0.35);
          border-radius: 14px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,220,150,0.12);
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .resource:hover {
          transform: translateY(-3px);
          border-color: rgba(212,175,55,0.7);
        }

        .resource-info small {
          display: block;
          color: #b7a887;
          font-size: 12px;
        }

        .resource-info strong {
          display: block;
          color: #f4d77a;
          font-size: 22px;
          letter-spacing: 1px;
        }

        /* Навигация */
        .navigation {
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 0 28px 18px;
        }

        .navigation button.active {
          background: linear-gradient(180deg, #8a6a26 0%, #4f3912 100%) !important;
          border-color: #f0d77a !important;
          box-shadow: inset 0 1px 0 rgba(255,240,180,0.35), 0 0 22px rgba(212,175,55,0.55);
        }

        /* Основной контейнер */
        .main {
          width: 100%;
          box-sizing: border-box;
          padding: 20px 28px 40px;
        }

        .welcome {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 28px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(212,175,55,0.25);
        }

        .eyebrow {
          display: block;
          color: #b9954b;
          letter-spacing: 3px;
          font-size: 12px;
          margin-bottom: 8px;
        }

        .welcome h1 {
          font-size: 38px;
          margin: 0 0 8px;
        }

        .welcome p {
          color: #d4c4a0;
          margin: 0;
        }

        .level {
          padding: 10px 18px;
          border-radius: 999px;
          background: linear-gradient(180deg, #6b4f1d, #3d2c0f);
          border: 1px solid #b8963f;
          color: #f8e3a0;
          letter-spacing: 1px;
        }

        /* Замок-столица */
        .hero-castle {
          position: relative;
          width: 100%;
          min-height: 320px;
          margin-bottom: 32px;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(212,175,55,0.45);
          box-shadow: 0 16px 40px rgba(0,0,0,0.65), inset 0 0 60px rgba(0,0,0,0.6);
          background:
            radial-gradient(ellipse at 50% 20%, rgba(212,175,55,0.25), transparent 55%),
            linear-gradient(180deg, #2c1e12 0%, #1a1108 60%, #0d0805 100%);
          padding: 32px;
          box-sizing: border-box;
        }

        .hero-castle::before {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 55%;
          background:
            linear-gradient(90deg,
              transparent 0%,
              rgba(60,40,20,0.6) 15%,
              rgba(80,55,25,0.8) 15%,
              rgba(60,40,20,0.6) 18%,
              transparent 22%,
              rgba(80,55,25,0.7) 40%,
              rgba(100,70,30,0.9) 44%,
              rgba(80,55,25,0.7) 48%,
              transparent 52%,
              rgba(80,55,25,0.7) 75%,
              rgba(60,40,20,0.6) 80%,
              transparent 85%);
          filter: blur(1px);
          opacity: 0.8;
        }

        .hero-castle::after {
          content: '🏰';
          position: absolute;
          right: 32px;
          bottom: 20px;
          font-size: 140px;
          line-height: 1;
          filter: drop-shadow(0 0 30px rgba(212,175,55,0.45));
          opacity: 0.9;
        }

        .castle-content {
          position: relative;
          z-index: 2;
          max-width: 60%;
        }

        .castle-label {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(0,0,0,0.5);
          border: 1px solid rgba(212,175,55,0.4);
          color: #f4d77a;
          font-size: 11px;
          letter-spacing: 2px;
          margin-bottom: 14px;
        }

        .castle-content h2 {
          font-size: 46px;
          margin: 0 0 8px;
        }

        .castle-content p {
          color: #d4c4a0;
          margin: 0 0 20px;
        }

        .castle-stats {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .castle-stats > div {
          padding: 12px 18px;
          background: rgba(0,0,0,0.55);
          border: 1px solid rgba(212,175,55,0.3);
          border-radius: 12px;
          min-width: 90px;
        }

        .castle-stats strong {
          display: block;
          color: #f4d77a;
          font-size: 24px;
        }

        .castle-stats small {
          color: #b7a887;
          font-size: 12px;
        }

        .hero-caption {
          position: absolute;
          top: 20px;
          right: 20px;
          padding: 6px 14px;
          background: rgba(0,0,0,0.55);
          border: 1px solid rgba(212,175,55,0.4);
          border-radius: 999px;
          color: #f4d77a;
          font-size: 10px;
          letter-spacing: 2px;
          z-index: 2;
        }

        /* Секции */
        .section {
          width: 100%;
          margin-bottom: 36px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 18px;
        }

        .section-heading h2 {
          font-size: 28px;
          margin: 0;
        }

        .section-note {
          color: #b7a887;
          font-size: 13px;
        }

        /* Карточки зданий */
        .building-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 18px;
          width: 100%;
        }

        .building {
          padding: 18px;
          background: linear-gradient(145deg, rgba(60,45,30,0.95), rgba(35,25,18,0.95));
          border: 1px solid rgba(212,175,55,0.35);
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,220,150,0.12);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          display: flex;
          flex-direction: column;
          gap: 10px;
          animation: fadeUp 0.5s ease both;
        }

        .building:hover {
          transform: translateY(-4px);
          border-color: rgba(212,175,55,0.75);
          box-shadow: 0 14px 36px rgba(0,0,0,0.7), 0 0 26px rgba(212,175,55,0.22), inset 0 1px 0 rgba(255,220,150,0.2);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .building-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .building-level {
          padding: 4px 10px;
          border-radius: 999px;
          background: linear-gradient(180deg, #6b4f1d, #3d2c0f);
          border: 1px solid #b8963f;
          color: #f8e3a0;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .building h3 {
          font-size: 20px;
          margin: 0;
          color: #f4d77a;
        }

        .building-description {
          color: #b7a887;
          font-size: 13px;
          margin: 0;
        }

        .production {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          color: #f4d77a;
          font-size: 14px;
        }

        .production small {
          color: #b7a887;
          font-size: 11px;
          margin-left: auto;
        }

        .cost-title {
          color: #b9954b;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .cost {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          color: #f4d77a;
          font-size: 13px;
        }

        .cost span, .production span {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .building button {
          margin-top: auto;
          width: 100%;
          padding: 12px;
          font-size: 13px;
          letter-spacing: 1px;
        }

        /* Карта */
        .map-panel {
          width: 100%;
          padding: 28px;
          box-sizing: border-box;
          border-radius: 18px;
          background: linear-gradient(145deg, rgba(45,35,22,0.95), rgba(25,18,12,0.95));
          border: 1px solid rgba(212,175,55,0.35);
          box-shadow: 0 12px 36px rgba(0,0,0,0.6);
          margin-bottom: 36px;
        }

        .map-panel h2 {
          font-size: 30px;
          margin: 8px 0;
        }

        .map-panel p {
          color: #d4c4a0;
          margin: 0 0 20px;
        }

        .map {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          max-width: 520px;
          aspect-ratio: 1 / 1;
          padding: 14px;
          background: radial-gradient(circle at 50% 50%, rgba(60,45,25,0.6), rgba(15,10,6,0.9));
          border: 2px solid rgba(212,175,55,0.5);
          border-radius: 16px;
          box-shadow: inset 0 0 40px rgba(0,0,0,0.8), 0 0 30px rgba(212,175,55,0.15);
          margin-bottom: 18px;
        }

        .map-tile {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 42px;
          border-radius: 10px;
          border: 1px solid rgba(212,175,55,0.2);
          background: rgba(0,0,0,0.35);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }

        .map-tile:hover {
          transform: scale(1.06);
          border-color: rgba(212,175,55,0.7);
          box-shadow: 0 0 20px rgba(212,175,55,0.35);
        }

        .map-tile.capital {
          background: radial-gradient(circle, rgba(212,175,55,0.35), rgba(0,0,0,0.4));
          border-color: #f4d77a;
          box-shadow: 0 0 24px rgba(212,175,55,0.55), inset 0 0 20px rgba(212,175,55,0.25);
        }

        .map-note {
          color: #b7a887;
          font-size: 13px;
        }

        /* Админ-панель */
        .admin-panel {
          width: 100%;
          padding: 24px;
          box-sizing: border-box;
          border-radius: 16px;
          background: linear-gradient(145deg, rgba(50,35,20,0.97), rgba(28,18,10,0.97));
          border: 2px solid rgba(212,175,55,0.5);
          box-shadow: 0 12px 36px rgba(0,0,0,0.7), 0 0 30px rgba(212,175,55,0.15);
          margin-bottom: 36px;
        }

        .admin-panel h2 {
          font-size: 26px;
          margin: 8px 0 12px;
        }

        .admin-panel h3 {
          font-size: 18px;
          margin: 18px 0 10px;
          color: #f4d77a;
        }

        .warning {
          padding: 12px 16px;
          background: rgba(120, 40, 20, 0.4);
          border: 1px solid rgba(220, 100, 60, 0.6);
          border-radius: 10px;
          color: #f5c8a8;
          font-size: 13px;
          margin: 12px 0;
        }

        .admin-actions {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 10px;
          margin-bottom: 16px;
        }

        .admin-actions button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          font-size: 13px;
        }

        .close-admin {
          padding: 12px 24px;
          background: linear-gradient(180deg, #5c1f1f, #2e0e0e) !important;
          border-color: #a84040 !important;
        }

        .close-admin:hover {
          background: linear-gradient(180deg, #7a2828, #3e1313) !important;
          border-color: #d05a5a !important;
        }

        /* Подвал */
        footer {
          width: 100%;
          box-sizing: border-box;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          padding: 20px 28px;
          border-top: 1px solid rgba(212,175,55,0.25);
          color: #b7a887;
          font-size: 13px;
          letter-spacing: 1px;
        }

        /* Скроллбар */
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-track { background: #1a1410; }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #6b4f1d, #3d2c0f);
          border-radius: 6px;
          border: 1px solid rgba(212,175,55,0.3);
        }
        ::-webkit-scrollbar-thumb:hover { background: #8a6a26; }

        /* Адаптив для телефонов */
        @media (max-width: 768px) {
          .resource-bar { grid-template-columns: repeat(2, 1fr); }
          .welcome h1 { font-size: 28px; }
          .castle-content { max-width: 100%; }
          .hero-castle::after { font-size: 90px; opacity: 0.4; }
          .topbar { padding: 12px 16px; }
          .resource-bar, .navigation, .main, footer { padding-left: 16px; padding-right: 16px; }
        }
      `}</style>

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
            <span>✦</span> Уровень 1
          </div>
        </section>

        {tab === 'kingdom' && (
          <>
            <section className="hero-castle">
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

                <span className="section-n
                Полное обновление App.tsx — стили, значки, карточки
