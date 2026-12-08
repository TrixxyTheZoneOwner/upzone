
import { useState, useEffect } from 'react';

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        ready: () => void;
        expand: () => void;
        initDataUnsafe?: {
          user?: {
            first_name?: string;
            username?: string;
          };
        };
      };
    };
  }
}

const prizes = [10, 25, 50, 100, 150, 200];

export default function App() {
  const telegram = window.Telegram?.WebApp;
  const user = telegram?.initDataUnsafe?.user;

  const [points, setPoints] = useState(1000);
  const [page, setPage] = useState('Главная');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    telegram?.ready();
    telegram?.expand();
  }, [telegram]);

  function spinWheel() {
    if (spinning) return;

    setSpinning(true);
    setMessage('');

    const prize = prizes[Math.floor(Math.random() * prizes.length)];
    const extraRotation = 1800 + Math.floor(Math.random() * 360);

    setRotation(old => old + extraRotation);

    setTimeout(() => {
      setPoints(old => old + prize);
      setMessage(`Поздравляем! Ты получил ${prize} ⭐`);
      setSpinning(false);
    }, 3500);
  }

  const name = user?.first_name || 'Игрок';

  return (
    <div className="app">
      <header>
        <h1>⚡ UpZone</h1>
        <p>Привет, {name}!</p>
      </header>

      <div className="balance">
        <span>Твой виртуальный баланс</span>
        <h2>⭐ {points}</h2>
      </div>

      <nav>
        {['Главная', 'Игры', 'Подарки', 'Профиль'].map(item => (
          <button key={item} onClick={() => setPage(item)}>
            {item}
          </button>
        ))}
      </nav>

      <main>
        {page === 'Главная' && (
          <>
            <h2>Добро пожаловать!</h2>
            <p>Играй, выполняй задания и собирай награды.</p>
          </>
        )}

        {page === 'Игры' && (
          <>
            <h2>🎡 Колесо удачи</h2>
            <p>Испытай удачу и получи виртуальные очки!</p>

            <div className="wheel-pointer">▼</div>

            <div
              className="wheel"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: 'transform 3.5s cubic-bezier(0.15, 0.75, 0.15, 1)'
              }}
            >
              {prizes.map((prize, i) => (
                <div
                  key={i}
                  className="wheel-label"
                  style={{
                    transform: `rotate(${i * 60 + 30}deg) translateY(-85px)`
                  }}
                >
                  {prize}
                </div>
              ))}
            </div>

            <button disabled={spinning} onClick={spinWheel}>
              {spinning ? 'Крутится...' : '🎡 Крутить колесо'}
            </button>

            <h3>{message}</h3>

            <p>Награды: 10, 25, 50, 100, 150 или 200 ⭐</p>
            <p>Вращения бесплатные. Очки виртуальные.</p>
          </>
        )}

        {page === 'Подарки' && (
          <>
            <h2>🎁 Подарки</h2>
            <p>Здесь появятся твои виртуальные подарки.</p>
          </>
        )}

        {page === 'Профиль' && (
          <>
            <h2>👤 Профиль</h2>
            <p>Имя: {name}</p>
            <p>Username: @{user?.username || 'не указан'}</p>
            <p>Баланс: ⭐ {points}</p>
          </>
        )}
      </main>
    </div>
  );
}
