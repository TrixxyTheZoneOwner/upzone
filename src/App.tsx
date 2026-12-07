
import { useState } from 'react';

export default function App() {
  const [points, setPoints] = useState(1000);
  const [page, setPage] = useState('Главная');

  return (
    <div className="app">
      <header>
        <h1>⚡ UpZone</h1>
        <p>Твоя игровая зона</p>
      </header>

      <div className="balance">
        <span>Твой баланс</span>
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
          <p>Добро пожаловать в UpZone!</p>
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
          <p>Твой профиль UpZone</p>
        )}
      </main>
    </div>
  );
}
