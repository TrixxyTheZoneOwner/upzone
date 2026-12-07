
import { useState } from 'react';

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

export default function App() {
  const telegram = window.Telegram?.WebApp;
  const user = telegram?.initDataUnsafe?.user;

  const [points, setPoints] = useState(1000);
  const [page, setPage] = useState('Главная');

  telegram?.ready();
  telegram?.expand();

  const name = user?.first_name || 'Игрок';

  return (
    <div className="app">
      <header>
        <h1>⚡ UpZone</h1>
        <p>Привет, {name}! 👋</p>
        <p>Твоя игровая зона</p>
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
        <h2>{page}</h2>

        {page === 'Главная' && (
          <p>Добро пожаловать в UpZone, {name}!</p>
        )}

        {page === 'Игры' && (
          <div>
            <p>🎡 Колесо удачи</p>
            <button onClick={() => setPoints(p => p + 50)}>
              Получить 50 ⭐
            </button>
            <p>🎁 Бесплатные кейсы</p>
            <p>🎯 Ежедневные задания</p>
          </div>
        )}

        {page === 'Подарки' && (
          <p>Здесь будут твои виртуальные подарки.</p>
        )}

        {page === 'Профиль' && (
          <div>
            <p>👤 Имя: {name}</p>
            <p>Username: @{user?.username || 'не указан'}</p>
            <p>⭐ Баланс: {points}</p>
          </div>
        )}
      </main>
    </div>
  );
}
