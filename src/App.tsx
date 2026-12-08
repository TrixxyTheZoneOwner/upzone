
import { useEffect, useState } from 'react';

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
            id?: number;
          };
        };
      };
    };
  }
}

const prizes = [10, 25, 50, 100, 150, 200];

const dailyRewards = [
  { type: 'points', amount: 5, name: '5 ⭐' },
  { type: 'points', amount: 10, name: '10 ⭐' },
  { type: 'points', amount: 15, name: '15 ⭐' },
  { type: 'item', amount: 0, name: 'Фиолетовый кристалл 💎' },
  { type: 'points', amount: 5, name: '5 ⭐' },
];

function loadData(key: string, fallback: any) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const telegram = window.Telegram?.WebApp;
  const user = telegram?.initDataUnsafe?.user;

  const userKey = user?.id ? String(user.id) : 'guest';
  const storageKey = `upzone_${userKey}`;

  const today = new Date().toLocaleDateString('en-CA');

  const [points, setPoints] = useState<number>(
    () => loadData(`${storageKey}_points`, 1000)
  );

  const [collection, setCollection] = useState<string[]>(
    () => loadData(`${storageKey}_collection`, [])
  );

  const [dailyOpened, setDailyOpened] = useState(
    () => loadData(`${storageKey}_daily`, '') === today
  );

  const [page, setPage] = useState('Главная');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState('');
  const [dailyMessage, setDailyMessage] = useState('');

  useEffect(() => {
    telegram?.ready();
    telegram?.expand();
  }, []);

  useEffect(() => {
    localStorage.setItem(`${storageKey}_points`, JSON.stringify(points));
  }, [points, storageKey]);

  useEffect(() => {
    localStorage.setItem(
      `${storageKey}_collection`,
      JSON.stringify(collection)
    );
  }, [collection, storageKey]);

  useEffect(() => {
    if (dailyOpened) {
      localStorage.setItem(
        `${storageKey}_daily`,
        JSON.stringify(today)
      );
    }
  }, [dailyOpened, storageKey, today]);

  const name = user?.first_name || 'Игрок';

  function spinWheel() {
    if (spinning) return;

    setSpinning(true);
    setMessage('');

    const prize = prizes[Math.floor(Math.random() * prizes.length)];

    setRotation(old => old + 1800 + Math.floor(Math.random() * 360));

    setTimeout(() => {
      setPoints(old => old + prize);
      setMessage(`Ты получил ${prize} ⭐`);
      setSpinning(false);
    }, 3500);
  }

  function openDailyCase() {
    if (dailyOpened) return;

    const reward =
      dailyRewards[Math.floor(Math.random() * dailyRewards.length)];

    if (reward.type === 'points') {
      setPoints(old => old + reward.amount);
    } else {
      setCollection(old => [...old, reward.name]);
    }

    setDailyOpened(true);
    setDailyMessage(`Твоя награда: ${reward.name}`);
  }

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
        {['Главная', 'Игры', 'Кейсы', 'Подарки', 'Профиль'].map(item => (
          <button key={item} onClick={() => setPage(item)}>
            {item}
          </button>
        ))}
      </nav>

      <main>
        {page === 'Главная' && (
          <>
            <h2>Добро пожаловать в UpZone!</h2>
            <p>Играй, открывай кейсы и собирай коллекцию.</p>
          </>
        )}

        {page === 'Игры' && (
          <>
            <h2>🎡 Колесо удачи</h2>
            <p>Получи случайную виртуальную награду!</p>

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
            <p>Бесплатная игра с виртуальными очками.</p>
          </>
        )}

        {page === 'Кейсы' && (
          <>
            <h2>🎁 Кейсы UpZone</h2>

            <section className="case-card">
              <div className="case-icon">🎁</div>
              <h3>Ежедневный кейс</h3>
              <p>Один бесплатный кейс каждый день.</p>
              <p>Внутри: небольшие награды ⭐ и коллекционные предметы 💎</p>

              <button disabled={dailyOpened} onClick={openDailyCase}>
                {dailyOpened ? 'Уже открыт сегодня' : 'Открыть кейс'}
              </button>

              <p className="case-result">{dailyMessage}</p>
            </section>

            <section className="case-card referral-card">
              <div className="case-icon">💎</div>
              <h3>Реферальный кейс</h3>
              <p>Пригласи 5 друзей и получи особый кейс.</p>

              <div className="progress">
                <div className="progress-fill" style={{ width: '0%' }} />
              </div>

              <p>Приглашено: 0 из 5</p>
              <button disabled>Пока недоступен</button>

              <p className="case-result">
                Проверку приглашений подключим позже.
              </p>
            </section>
          </>
        )}

        {page === 'Подарки' && (
          <>
            <h2>🎁 Моя коллекция</h2>
            {collection.length === 0 ? (
              <p>Пока подарков нет. Попробуй открыть ежедневный кейс!</p>
            ) : (
              collection.map((item, index) => (
                <p key={index}>💎 {item}</p>
              ))
            )}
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
