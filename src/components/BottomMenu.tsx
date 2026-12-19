import React from 'react';

export type TabKey =
  | 'city'
  | 'map'
  | 'army'
  | 'tasks'
  | 'forge'
  | 'tavern'
  | 'academy'
  | 'ratings'
  | 'fullscreen';

interface BottomMenuProps {
  active: TabKey;
  onChange: (tab: TabKey) => void;
  onLogout?: () => void;
  badges?: Partial<Record<TabKey, number>>;
}

const TABS: { key: TabKey; label: string; icon: string }[] = [
  { key: 'city', label: 'ГОРОД', icon: '🏰' },
  { key: 'map', label: 'КАРТА', icon: '🗺️' },
  { key: 'army', label: 'АРМИЯ', icon: '⚔️' },
  { key: 'tasks', label: 'ЗАДАНИЯ', icon: '📜' },
  { key: 'forge', label: 'КУЗНИЦА', icon: '⚒️' },
  { key: 'fullscreen', label: 'ЭКРАН', icon: '⛶' },
  { key: 'academy', label: 'АКАДЕМИЯ', icon: '📚' },
  { key: 'ratings', label: 'РЕЙТИНГИ', icon: '🏆' },
];

function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn('Не удалось открыть полный экран:', err);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.warn('Не удалось выйти из полного экрана:', err);
      });
    }
  } catch (e) {
    console.warn('Fullscreen API недоступен:', e);
  }
}

export const BottomMenu: React.FC<BottomMenuProps> = ({ active, onChange, onLogout, badges }) => {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: 12,
        padding: '10px 18px',
        background: 'linear-gradient(180deg, rgba(20,24,36,0.92), rgba(10,12,20,0.96))',
        border: '1px solid rgba(201,164,58,0.55)',
        borderRadius: 18,
        boxShadow: '0 8px 30px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
        zIndex: 200,
      }}
    >
      {TABS.map(({ key, label, icon }) => {
        const isActive = active === key;
        const badge = badges?.[key];

        return (
          <button
            key={key}
            onClick={() => {
              if (key === 'fullscreen') {
                toggleFullscreen();
              } else {
                onChange(key);
              }
            }}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              width: 66,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                background: isActive
                  ? 'radial-gradient(circle at 30% 25%, #ffe08a, #c9972b 75%)'
                  : 'radial-gradient(circle at 30% 25%, #3a4256, #1a1f2e 75%)',
                border: isActive
                  ? '2px solid #fff3c4'
                  : '2px solid rgba(201,164,58,0.65)',
                boxShadow: isActive
                  ? '0 0 20px rgba(255,215,90,0.7), inset 0 1px 0 rgba(255,255,255,0.4)'
                  : 'inset 0 1px 0 rgba(255,255,255,0.12), 0 3px 8px rgba(0,0,0,0.5)',
                transition: 'all 0.18s ease',
                transform: isActive ? 'translateY(-4px) scale(1.05)' : 'none',
              }}
            >
              <span style={{ filter: isActive ? 'none' : 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))' }}>
                {icon}
              </span>
            </div>

            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 0.5,
                color: isActive ? '#ffe9a8' : '#c8cfdd',
                textShadow: '0 1px 2px rgba(0,0,0,0.9)',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </span>

            {badge !== undefined && badge > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -2,
                  right: 4,
                  minWidth: 18,
                  height: 18,
                  padding: '0 5px',
                  borderRadius: 9,
                  background: '#d43a2f',
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(255,255,255,0.4)',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.5)',
                }}
              >
                {badge > 99 ? '99+' : badge}
              </span>
            )}
          </button>
        );
      })}

      {onLogout && (
        <button
          onClick={onLogout}
          title="Выйти"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            width: 66,
            marginLeft: 6,
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              background: 'radial-gradient(circle at 30% 25%, #e06a5a, #7a2a20 75%)',
              border: '2px solid rgba(255,180,160,0.65)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25), 0 3px 8px rgba(0,0,0,0.5)',
            }}
          >
            <span>🚪</span>
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 0.5,
              color: '#ffb0a0',
              textShadow: '0 1px 2px rgba(0,0,0,0.9)',
              whiteSpace: 'nowrap',
            }}
          >
            ВЫЙТИ
          </span>
        </button>
      )}
    </div>
  );
};
