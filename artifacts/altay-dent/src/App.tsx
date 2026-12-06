import './altay-dent.css';
import { useEffect, useState, type CSSProperties, type FormEvent, type PointerEvent } from 'react';
import { ArrowRight, Check, ChevronDown, Heart, MapPin, Menu, Phone, ShieldCheck, Sparkles, X } from 'lucide-react';

const phoneNumbers = ['+7 702 907-40-06', '+7 775 588-88-15', '+7 778 007-10-30', '+7 776 185-00-77'];
const doctorPhotos = ['/images/doctor-1.webp', '/images/doctor-2.webp', '/images/doctor-3.webp'];
const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
const address = 'г. Астана, ул. Александра Бараева, 14';
const addressText = <>г.&nbsp;Астана, ул.&nbsp;Александра Бараева, 14</>;
const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const navItems = [
  ['#approach', 'О клинике'],
  ['#family', 'Услуги'],
  ['#comfort', 'Комфорт'],
  ['#team', 'Команда'],
  ['#contacts', 'Контакты'],
];

function ToothMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 280 300" role="img" aria-label="Иллюстрация зуба с\u00a0мягким голубым свечением">
      <defs>
        <linearGradient id="toothFill" x1="40" y1="30" x2="220" y2="270" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" /><stop offset=".55" stopColor="#E5F2FA" /><stop offset="1" stopColor="#75B9E3" />
        </linearGradient>
        <radialGradient id="toothAura"><stop stopColor="#75B9E3" stopOpacity=".5" /><stop offset="1" stopColor="#75B9E3" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="144" cy="157" rx="132" ry="128" fill="url(#toothAura)" />
      <path d="M78 57c-24 4-39 26-39 54 0 30 14 43 22 68 8 27 10 80 30 84 22 4 25-70 48-71 24-1 27 75 48 71 19-4 24-58 32-86 7-25 23-44 19-74-4-31-25-51-52-48-19 2-30 13-49 13-21 0-37-15-59-11Z" fill="url(#toothFill)" stroke="#75B9E3" strokeWidth="3" />
      <path d="M77 77c15-15 41-10 56-3" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="8" opacity=".8" />
      <ellipse cx="142" cy="144" rx="110" ry="33" fill="none" stroke="#3998D0" strokeWidth="2" opacity=".45" transform="rotate(-19 142 144)" />
      <ellipse cx="142" cy="144" rx="110" ry="33" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity=".7" transform="rotate(18 142 144)" />
      <circle cx="228" cy="86" r="5" fill="#FFFFFF" /><circle cx="48" cy="191" r="3" fill="#75B9E3" />
    </svg>
  );
}

function ComfortTooth({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 280 320" role="img" aria-label="Иллюстрация зуба">
      <defs>
        <linearGradient id="cfBody" x1="50" y1="20" x2="230" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" /><stop offset=".38" stopColor="#BFE3F7" /><stop offset=".78" stopColor="#3998D0" /><stop offset="1" stopColor="#1C6FA6" />
        </linearGradient>
        <linearGradient id="cfSweep" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#FFFFFF" stopOpacity="0" /><stop offset=".5" stopColor="#EAF6FF" stopOpacity=".42" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
        <filter id="cfBlur" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="9" /></filter>
        <radialGradient id="cfGloss" cx=".28" cy=".16" r=".5"><stop stopColor="#FFFFFF" stopOpacity=".95" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
        <clipPath id="cfClip"><path id="cfShape" d="M80 50c-27 4-43 28-43 59 0 32 16 47 24 74 8 29 10 88 32 92 24 4 27-77 51-78 26-1 29 82 52 78 21-4 26-63 34-94 7-27 25-48 21-81-4-34-28-56-57-53-21 2-32 15-53 15-23 0-40-17-61-13Z" /></clipPath>
      </defs>
      <g clipPath="url(#cfClip)">
        <rect width="280" height="320" fill="url(#cfBody)" />
        <rect width="280" height="320" fill="url(#cfGloss)" />
        <g className="cf-shine"><path d="M-90 -10h80l140 340h-80Z" fill="url(#cfSweep)" filter="url(#cfBlur)" /></g>
      </g>
      <path d="M70 80c15-17 40-13 60-6" fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="10" opacity=".95" />
      <path d="M52 132c-3 13 0 24 6 33" fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="6" opacity=".75" />
    </svg>
  );
}

// подсветка карточки следует за курсором
const spot = (event: PointerEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`);
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [smsHref, setSmsHref] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDialogOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openBooking = () => {
    setSmsHref('');
    setFormError('');
    setDialogOpen(true);
    setMenuOpen(false);
  };

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const service = String(data.get('service') || '').trim();
    if (name.length < 2 || !/^[+()\d\s-]{7,}$/.test(phone) || !service) {
      setFormError('Проверьте имя, телефон и\u00a0выбранную услугу');
      return;
    }
    const message = `Здравствуйте! Меня зовут ${name}\nХочу записаться на\u00a0услугу: ${service}\nМой телефон: ${phone}`;
    setSmsHref(`sms:+77029074006?body=${encodeURIComponent(message)}`);
    setFormError('');
  };

  const goTo = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand" aria-label="Altay Dent — на\u00a0главную" onClick={goTo}>
            <span className="brand-symbol"><span /></span>
            <span className="brand-name">altay<span>dent</span><small>СТОМАТОЛОГИЯ ДЛЯ СЕМЬИ</small></span>
          </a>
          <nav className="desktop-nav" aria-label="Основная навигация">
            {navItems.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="header-phone" href={phoneHref(phoneNumbers[0])}><Phone size={15} />{phoneNumbers[0]}</a>
          <button className="button button-small header-cta" onClick={openBooking}>Записаться</button>
          <button className={`menu-toggle ${menuOpen ? 'active' : ''}`} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div className={`mobile-nav ${menuOpen ? 'open' : ''}`} id="mobile-navigation" aria-hidden={!menuOpen}>
          {navItems.map(([href, label]) => <a key={href} href={href} tabIndex={menuOpen ? 0 : -1} onClick={goTo}>{label}<ArrowRight size={16} /></a>)}
          <a className="mobile-nav-phone" href={phoneHref(phoneNumbers[0])} tabIndex={menuOpen ? 0 : -1}><Phone size={16} />{phoneNumbers[0]}</a>
          <button className="button" onClick={openBooking} tabIndex={menuOpen ? 0 : -1}>Записаться на&nbsp;приём</button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap" id="approach">
          <div className="hero-copy" data-reveal>
            <span className="eyebrow"><span className="eyebrow-dot" /> Altay Dent · Астана</span>
            <h1>Здоровая улыбка начинается с&nbsp;<em>понятного плана лечения</em></h1>
            <p className="hero-intro">Стоматологическая помощь для&nbsp;взрослых&nbsp;и&nbsp;детей — спокойно, внимательно и&nbsp;с&nbsp;заботой о&nbsp;каждом</p>
            <div className="hero-actions">
              <button className="button" onClick={openBooking}><span>Записаться на&nbsp;приём</span></button>
              <a className="button button-outline" href="#family"><span>Узнать о&nbsp;лечении</span></a>
            </div>
            <div className="hero-address"><MapPin size={16} /><a href={mapHref} target="_blank" rel="noreferrer">{addressText}</a></div>
          </div>
          <div className="hero-art" aria-label="Зуб в\u00a0орбитальных линиях — символ внимательного подхода" data-reveal>
            <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
            <span className="art-label label-top">ЗАБОТА<br />О ВАШЕЙ УЛЫБКЕ</span>
            <ToothMark className="hero-tooth" />
            <div className="art-note"><span className="note-icon"><ShieldCheck size={18} /></span><span><b>Понятный план</b><small>без&nbsp;лишних вопросов</small></span></div>
            <span className="art-index">01 / 06</span>
          </div>
        </section>

        <section className="anxiety-section" id="plan">
          <div className="section-wrap anxiety-inner">
            <div className="section-intro" data-reveal>
              <span className="eyebrow">Всё начинается с&nbsp;диалога</span>
              <h2>Не откладывайте здоровье зубов <span className="no-break">из-за&nbsp;страха</span> и&nbsp;неопределенности</h2>
              <p>Обсудим ваши вопросы и&nbsp;расскажем<br />о&nbsp;возможных следующих шагах</p>
            </div>
            <div className="care-illustration" data-reveal>
              <img className="care-clinic-photo" src="/images/clinic-interior.webp" alt="Современный стоматологический кабинет Altay Dent" loading="lazy" decoding="async" />
              <span className="care-figcaption">КОМФОРТНОЕ ПРОСТРАНСТВО<br />ДЛЯ ВАШЕГО ВИЗИТА</span>
            </div>
            <div className="steps-grid" data-reveal>
              <article className="step-card" style={{ '--i': 0 } as CSSProperties}><span className="step-number">01</span><h3>Задайте вопрос</h3><p>Расскажите, что вас беспокоит и&nbsp;чего вы ожидаете от&nbsp;визита</p></article>
              <article className="step-card" style={{ '--i': 1 } as CSSProperties}><span className="step-number">02</span><h3>Обсудим варианты</h3><p>Врач объяснит возможные решения понятным языком</p></article>
              <article className="step-card" style={{ '--i': 2 } as CSSProperties}><span className="step-number">03</span><h3>Выберите следующий шаг</h3><p>Решение о&nbsp;дальнейшем лечении остаётся за&nbsp;вами</p></article>
            </div>
            <div className="center-action"><button className="button" onClick={openBooking}><span>Записаться на&nbsp;приём</span></button></div>
          </div>
        </section>

        <section className="family-section section-wrap" id="family">
          <div className="family-heading" data-reveal>
            <div><span className="eyebrow">Внимание каждому поколению</span><h2>Стоматологическая помощь <span className="hl">для&nbsp;всей семьи</span></h2></div>
            <a href="#contacts" className="round-arrow" aria-label="Перейти к\u00a0контактам"><ArrowRight /></a>
          </div>
          <div className="family-grid">
              <article className="family-feature" data-reveal onPointerMove={spot}>
              <div className="ff-grid" aria-hidden="true" /><div className="ff-glow" aria-hidden="true" />
              <div className="feature-art" aria-hidden="true"><span className="ff-halo" /><ToothMark className="family-tooth" /><span className="feature-ring" />
              </div>
              <span className="card-kicker">ЗАБОТА И&nbsp;ВНИМАНИЕ</span>
              <h3>Лечение зубов</h3>
              <p>Обсуждение состояния зубов&nbsp;и&nbsp;подходящего плана лечения</p>
              <div className="ff-chips"><span><Check size={14} />Осмотр</span><span><Sparkles size={14} />План лечения</span><span><ShieldCheck size={14} />Без спешки</span></div>
              <button className="button button-light button-small arrow-link" onClick={openBooking}><span>Обсудить визит</span><ArrowRight size={18} /></button>
            </article>
            <div className="family-side">
              <article className="family-mini" data-reveal>
                <div className="mini-icon mini-kids"><Heart size={20} /></div>
                <div className="family-mini-copy"><span className="card-kicker">ДЕТЯМ</span><h3>Детская стоматология</h3><p>Внимательный приём для&nbsp;маленьких пациентов</p></div>
                <button className="mini-arrow" onClick={openBooking} aria-label="Записаться на\u00a0детский приём"><ArrowRight size={17} /></button>
              </article>
              <article className="family-mini" data-reveal>
                <div className="mini-icon mini-care"><Sparkles size={20} /></div>
                <div className="family-mini-copy"><span className="card-kicker">ПРОФИЛАКТИКА</span><h3>Здоровье и&nbsp;уход</h3><p>Консультация по&nbsp;уходу за&nbsp;зубами и&nbsp;полостью рта</p></div>
                <button className="mini-arrow" onClick={openBooking} aria-label="Записаться на\u00a0консультацию"><ArrowRight size={17} /></button>
              </article>
            </div>
          </div>
          <div className="service-ribbon" data-reveal>
            <div><ShieldCheck /><span><b>Внимательный приём</b><small>Без&nbsp;спешки и&nbsp;давления</small></span></div>
            <div><Heart /><span><b>Забота о&nbsp;семье</b><small>Взрослым и&nbsp;детям</small></span></div>
            <div><Sparkles /><span><b>Ясные объяснения</b><small>О&nbsp;каждом следующем шаге</small></span></div>
          </div>
        </section>

        <section className="comfort-section" id="comfort">
          <div className="comfort-inner section-wrap">
            <div className="comfort-copy" data-reveal>
              <span className="eyebrow eyebrow-light">Спокойствие на&nbsp;каждом этапе</span>
              <h2>Понятная стоматология с&nbsp;заботой о&nbsp;вашем комфорте</h2>
              <p>Мы внимательно относимся к&nbsp;вашим вопросам и&nbsp;помогаем разобраться в&nbsp;плане лечения</p>
              <button className="button button-light" onClick={openBooking}><span>Обсудить визит</span><ArrowRight size={18} /></button>
              <div className="comfort-points">
                <div><span>01</span><b>Объясняем</b></div><div><span>02</span><b>Слушаем</b></div><div><span>03</span><b>Поддерживаем</b></div>
              </div>
            </div>
            <div className="comfort-art" aria-hidden="true" data-reveal>
              <div className="comfort-glow" /><i className="cm-ripple" /><i className="cm-ripple cm-ripple-2" /><div className="comfort-ring ring-1" /><div className="comfort-ring ring-2" /><span className="cm-orbit"><i /><i /><i /></span>
              <ComfortTooth className="comfort-tooth" />
              <span className="comfort-caption">ALTAY DENT<br /><small>ВАША УЛЫБКА — НАШЕ ВНИМАНИЕ</small></span>
              <span className="cm-chip cm-chip-1"><Heart size={15} />Забота</span><span className="cm-chip cm-chip-2"><ShieldCheck size={15} />Спокойствие</span><span className="cm-chip cm-chip-3"><Sparkles size={15} />Чистота</span>
            </div>
          </div>
        </section>

        <section className="team-section section-wrap" id="team">
          <div className="team-heading" data-reveal>
            <span className="eyebrow">Встреча начинается с&nbsp;доверия</span>
            <h2>Команда, которой доверяют тысячи пациентов</h2>
            <p>Знакомство с&nbsp;врачом — важная часть спокойного визита</p>
          </div>
          <div className="team-cards" data-reveal>
            {doctorPhotos.map((photo, item) => <article className="team-card" key={photo}>
              <div className={`team-portrait portrait-${item + 1}`}><img src={photo} alt="Портрет врача-стоматолога" loading="lazy" decoding="async" /></div>
              <div className="team-card-copy"><span className="card-kicker">СТОМАТОЛОГИЯ · ALTAY DENT</span><h3>Внимание<br />к&nbsp;вашему комфорту</h3><button className="button button-small team-link" onClick={openBooking}><span>Записаться на&nbsp;приём</span></button></div>
            </article>)}
          </div>
          <div className="team-foot"><span>Altay Dent · Астана</span><a href="#contacts">Контакты клиники <ArrowRight size={15} /></a></div>
        </section>

        <section className="smile-section" id="smile">
          <div className="section-wrap smile-inner">
            <div className="smile-heading" data-reveal><span className="eyebrow">Altay Dent</span><h2>Ваша <span className="hl">лучшая улыбка</span> — наша работа</h2></div>
            <article className="smile-feature" data-reveal>
              <img className="smile-feature-photo" src="/images/dentist-at-work.webp" alt="Врач-стоматолог заботливо работает с\u00a0пациентом" loading="lazy" decoding="async" />
              <div className="smile-feature-copy"><p>Каждый визит начинается с&nbsp;внимания к&nbsp;вам</p><button className="button" onClick={openBooking}><span>Записаться на&nbsp;приём</span></button></div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contacts">
        <div className="section-wrap footer-main">
          <div className="footer-brand"><a href="#top" className="brand"><span className="brand-symbol"><span /></span><span className="brand-name">altay<span>dent</span><small>СТОМАТОЛОГИЯ ДЛЯ СЕМЬИ</small></span></a><p>Стоматология для&nbsp;всей семьи<br />в&nbsp;Астане</p></div>
          <div className="footer-col"><span className="footer-label">НАВИГАЦИЯ</span>{navItems.slice(0, 4).map(([href, label]) => <a href={href} key={href}>{label}</a>)}</div>
          <div className="footer-col footer-address-col"><span className="footer-label">АДРЕС</span><a className="footer-address" href={mapHref} target="_blank" rel="noreferrer"><MapPin size={16} />{addressText}</a></div>
          <div className="footer-col footer-phones"><span className="footer-label">ТЕЛЕФОНЫ</span>{phoneNumbers.map((phone) => <a key={phone} href={phoneHref(phone)}><Phone size={14} />{phone}</a>)}</div>
        </div>
        <div className="footer-bottom section-wrap"><span>Altay Dent · Астана</span><a href={mapHref} target="_blank" rel="noreferrer">Найти на&nbsp;карте <ArrowRight size={14} /></a><a href="#top">Наверх <ChevronDown className="up-chevron" size={15} /></a></div>
      </footer>

      {dialogOpen && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialogOpen(false); }}>
        <section className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button className="dialog-close" onClick={() => setDialogOpen(false)} aria-label="Закрыть окно"><X /></button>
          {!smsHref ? <>
            <span className="eyebrow">Altay Dent · Астана</span><h2 id="booking-title">Обсудим ваш визит</h2><p className="dialog-intro">Оставьте данные — подготовим сообщение для&nbsp;клиники</p>
            <form onSubmit={submitBooking} noValidate>
              <label htmlFor="booking-name">Ваше имя</label><input id="booking-name" name="name" autoComplete="name" placeholder="Например, Айгуль" required minLength={2} />
              <label htmlFor="booking-phone">Номер телефона</label><input id="booking-phone" name="phone" type="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" required />
              <label htmlFor="booking-service">Предпочтительная услуга</label><select id="booking-service" name="service" defaultValue="" required><option value="" disabled>Выберите услугу</option><option>Консультация</option><option>Лечение зубов</option><option>Детская стоматология</option><option>Профилактика и&nbsp;уход</option><option>Другое</option></select>
              {formError && <p className="form-error" role="alert">{formError}</p>}
              <button className="button dialog-submit" type="submit"><span>Продолжить к&nbsp;SMS</span><ArrowRight size={18} /></button>
            </form>
            <p className="form-privacy">Нажимая «Продолжить», вы откроете приложение сообщений<br />Данные не отправляются автоматически</p>
          </> : <>
            <span className="success-mark"><Check /></span><h2 id="booking-title">Сообщение подготовлено</h2>
            <p className="dialog-intro">Ваше приложение сообщений откроется с&nbsp;текстом для&nbsp;Altay Dent. Чтобы отправить запрос, нажмите <b>«Отправить»</b> в&nbsp;приложении</p>
            <a className="button dialog-submit sms-button" href={smsHref}>Открыть сообщения <ArrowRight size={16} /></a>
            <div className="sms-fallback"><span>Если приложение сообщений не открылось</span><a href={phoneHref(phoneNumbers[0])}><Phone size={15} />Позвонить {phoneNumbers[0]}</a></div>
            <button className="dialog-done" onClick={() => setDialogOpen(false)}>Закрыть</button>
          </>}
        </section>
      </div>}
    </div>
  );
}

export default App;
