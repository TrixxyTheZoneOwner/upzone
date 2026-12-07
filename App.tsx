import { useState } from 'react';
import { Home, Gamepad2, Gift, UserRound, Sparkles, Trophy, Target, ChevronRight, Star, Zap, RotateCw, CheckCircle2 } from 'lucide-react';

type Tab = 'home' | 'games' | 'gifts' | 'profile';
const tasks = [
  { title: 'Загляни в UpZone', reward: 20, done: true },
  { title: 'Открой раздел игр', reward: 30, done: false },
  { title: 'Собери первый подарок', reward: 50, done: false },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [points, setPoints] = useState(120);
  const [wheelResult, setWheelResult] = useState<number | null>(null);
  const [caseOpened, setCaseOpened] = useState(false);
  const [completed, setCompleted] = useState<number[]>([0]);
  const [giftCount, setGiftCount] = useState(2);

  const spin = () => {
    if (points < 10) return;
    setPoints(p => p - 10);
    const prize = [5, 10, 15, 20, 30, 50][Math.floor(Math.random() * 6)];
    setWheelResult(prize);
    setPoints(p => p + prize);
  };

  const openCase = () => {
    if (caseOpened) return;
    setCaseOpened(true);
    setGiftCount(c => c + 1);
    setPoints(p => p + 15);
  };

  const completeTask = (i: number) => {
    if (completed.includes(i)) return;
    setCompleted(old => [...old, i]);
    setPoints(p => p + tasks[i].reward);
  };

  const nav = [
    { id: 'home' as Tab, label: 'Главная', icon: Home },
    { id: 'games' as Tab, label: 'Игры', icon: Gamepad2 },
    { id: 'gifts' as Tab, label: 'Подарки', icon: Gift },
    { id: 'profile' as Tab, label: 'Профиль', icon: UserRound },
  ];

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Zap size={19} fill="currentColor" /></div><span>Up<span className="accent">Zone</span></span></div>
      <div className="top-points"><Star size={15} fill="currentColor" /> {points.toLocaleString('ru-RU')}</div>
    </header>

    <main>
      {tab === 'home' && <>
        <section className="hero">
          <div className="hero-glow" />
          <div className="eyebrow"><Sparkles size={14}/> ТВОЯ ИГРОВАЯ ВСЕЛЕННАЯ</div>
          <h1>Играй.<br/><span>Собирай.</span><br/>Открывай новое.</h1>
          <p>Выполняй задания, пробуй мини-игры и пополняй свою коллекцию.</p>
          <button className="primary-btn" onClick={() => setTab('games')}>Перейти к играм <ChevronRight size={18}/></button>
          <div className="hero-orb orb-one">✦</div><div className="hero-orb orb-two">✧</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-icon purple"><Star size={17}/></div><strong>{points}</strong><span>Очки</span></div>
          <div className="stat-card"><div className="stat-icon pink"><Gift size={17}/></div><strong>{giftCount}</strong><span>Подарки</span></div>
          <div className="stat-card"><div className="stat-icon blue"><Trophy size={17}/></div><strong>Новичок</strong><span>Уровень</span></div>
        </section>

        <SectionTitle title="Быстрый доступ" action="Все игры" onAction={() => setTab('games')} />
        <div className="feature-grid">
          <button className="feature-card wheel-card" onClick={() => setTab('games')}><div className="feature-emoji">🎡</div><b>Колесо удачи</b><span>Испытай удачу</span><ChevronRight size={17}/></button>
          <button className="feature-card case-card" onClick={() => setTab('games')}><div className="feature-emoji">🎁</div><b>Подарочные кейсы</b><span>Открой сюрприз</span><ChevronRight size={17}/></button>
        </div>
        <SectionTitle title="Ежедневные задания" action="К заданиям" onAction={() => setTab('games')} />
        <div className="task-preview"><div className="task-check"><CheckCircle2 size={19}/></div><div><b>Заходи каждый день</b><span>Новые активности ждут тебя</span></div><div className="task-reward">+20 ★</div></div>
      </>}

      {tab === 'games' && <>
        <PageHeading eyebrow="ВЫБИРАЙ АКТИВНОСТЬ" title="Игры и задания" subtitle="Играй ради удовольствия и собирай виртуальные очки."/>
        <div className="game-panel">
          <div className="panel-top"><div><span className="tag">МИНИ-ИГРА</span><h2>Колесо удачи</h2><p>Стоимость попытки — 10 очков</p></div><div className="big-emoji">🎡</div></div>
          <div className="wheel-visual"><div className="wheel-center">UZ</div><span>✦</span></div>
          <button className="primary-btn full" onClick={spin} disabled={points < 10}><RotateCw size={17}/> Крутить за 10 очков</button>
          {wheelResult !== null && <div className="result-note">Тебе начислено <b>+{wheelResult} очков</b>!</div>}
        </div>
        <div className="game-panel">
          <div className="panel-top"><div><span className="tag pink-tag">СЮРПРИЗ</span><h2>Подарочный кейс</h2><p>Без ставок и денежных призов</p></div><div className="big-emoji">🎁</div></div>
          <div className="case-reward"><span>✨</span><div><b>Сюрприз UpZone</b><small>Виртуальный предмет + 15 очков</small></div></div>
          <button className="secondary-btn full" onClick={openCase} disabled={caseOpened}>{caseOpened ? 'Кейс уже открыт' : 'Открыть бесплатный кейс'}</button>
          {caseOpened && <div className="result-note">Получен виртуальный подарок и <b>+15 очков</b>!</div>}
        </div>
        <PageHeading eyebrow="НЕБОЛЬШИЕ ШАГИ — БОЛЬШИЕ НАГРАДЫ" title="Ежедневные задания" />
        <div className="task-list">{tasks.map((task, i) => <div className="task-row" key={task.title}><div className="task-icon"><Target size={18}/></div><div className="task-copy"><b>{task.title}</b><span>Награда: +{task.reward} очков</span></div><button className={completed.includes(i) ? 'done-btn' : 'claim-btn'} onClick={() => completeTask(i)} disabled={completed.includes(i)}>{completed.includes(i) ? 'Готово' : 'Забрать'}</button></div>)}</div>
      </>}

      {tab === 'gifts' && <>
        <PageHeading eyebrow="ТВОЯ КОЛЛЕКЦИЯ" title="Подарки" subtitle="Здесь будут храниться все твои виртуальные находки."/>
        <div className="collection-banner"><div className="collection-art">🎀</div><div><b>{giftCount} предмета в коллекции</b><span>Каждая находка — часть твоей истории</span></div></div>
        <div className="gift-grid">
          {['Кристалл удачи','Звёздный сувенир'].map((g, i) => <div className="gift-item" key={g}><div className="gift-art">{i === 0 ? '💎' : '🌟'}</div><b>{g}</b><span>Обычный предмет</span></div>)}
          {caseOpened && <div className="gift-item"><div className="gift-art">🎁</div><b>Сюрприз UpZone</b><span>Новый предмет</span></div>}
        </div>
        <p className="muted small">Пока это демонстрационная коллекция. После подключения базы данных предметы будут сохраняться в аккаунте.</p>
      </>}

      {tab === 'profile' && <>
        <PageHeading eyebrow="ТВОЙ АККАУНТ" title="Профиль" subtitle="Твоя игровая статистика UpZone."/>
        <div className="profile-card"><div className="avatar">U</div><h2>Игрок UpZone</h2><span className="level-pill">Уровень 1 · Новичок</span><div className="profile-stats"><div><b>{points}</b><span>Очки</span></div><div><b>{giftCount}</b><span>Подарки</span></div><div><b>{completed.length}</b><span>Задания</span></div></div></div>
        <div className="settings-row"><span><UserRound size={18}/> Telegram-профиль</span><span className="muted">Подключим позже</span></div>
        <div className="settings-row"><span><Trophy size={18}/> Достижения</span><ChevronRight size={18}/></div>
      </>}
    </main>

    <nav className="bottom-nav">{nav.map(item => {const Icon = item.icon; return <button key={item.id} className={tab === item.id ? 'nav-item active' : 'nav-item'} onClick={() => setTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>})}</nav>
    <div className="demo-label">ДЕМО-ВЕРСИЯ · ДАННЫЕ ПОКА НЕ СОХРАНЯЮТСЯ</div>
  </div>;
}

function SectionTitle({ title, action, onAction }: {title: string; action?: string; onAction?: () => void}) {
  return <div className="section-title"><h3>{title}</h3>{action && <button onClick={onAction}>{action} <ChevronRight size={15}/></button>}</div>;
}
function PageHeading({ eyebrow, title, subtitle }: {eyebrow: string; title: string; subtitle?: string}) {
  return <div className="page-heading"><div className="eyebrow"><Sparkles size={13}/>{eyebrow}</div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>;
}
