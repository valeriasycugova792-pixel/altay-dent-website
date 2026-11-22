export default function PlanTreatment() {
  return (
    <div className="deck-slide relative h-screen w-screen overflow-hidden">
      <div className="plan-backdrop absolute right-0 top-0 h-full w-[43vw]" />
      <main className="absolute inset-x-[6.2vw] top-[8vh] bottom-[7vh] grid grid-cols-[1.03fr_.97fr] items-center gap-[2vw]">
        <section className="relative z-10 flex h-full flex-col justify-center">
          <h1 className="deck-display max-w-[53vw] text-[4.1vw] text-[#253746]">Здоровая улыбка начинается с понятного плана лечения</h1>
          <ul className="mt-[5vh] flex max-w-[48vw] flex-col gap-[2.8vh]">
            <li className="flex items-start gap-[1.25vw]">
              <span className="mt-[0.75vw] h-[0.7vw] w-[0.7vw] shrink-0 rounded-full bg-[#3998D0]" />
              <span className="deck-body">Стоматологическая помощь для взрослых и детей</span>
            </li>
            <li className="flex items-start gap-[1.25vw]">
              <span className="mt-[0.75vw] h-[0.7vw] w-[0.7vw] shrink-0 rounded-full bg-[#3998D0]" />
              <span className="deck-body">Спокойный и понятный путь от вопроса к решению</span>
            </li>
            <li className="flex items-start gap-[1.25vw]">
              <span className="mt-[0.75vw] h-[0.7vw] w-[0.7vw] shrink-0 rounded-full bg-[#3998D0]" />
              <span className="deck-body">Запись на приём с первого экрана</span>
            </li>
          </ul>
        </section>

        <section className="plan-art relative flex h-full items-center justify-center">
          <div className="plan-orbit absolute h-[27vw] w-[37vw] rounded-[50%]" />
          <div className="plan-orbit plan-orbit-two absolute h-[35vw] w-[25vw] rounded-[50%]" />
          <svg viewBox="0 0 280 300" className="relative z-10 w-[29vw]" aria-hidden="true">
            <defs>
              <linearGradient id="planToothFill" x1="40" y1="30" x2="220" y2="270" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" /><stop offset=".55" stopColor="#E5F2FA" /><stop offset="1" stopColor="#75B9E3" />
              </linearGradient>
              <radialGradient id="planToothAura"><stop stopColor="#75B9E3" stopOpacity=".55" /><stop offset="1" stopColor="#75B9E3" stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse cx="144" cy="157" rx="132" ry="128" fill="url(#planToothAura)" />
            <path d="M78 57c-24 4-39 26-39 54 0 30 14 43 22 68 8 27 10 80 30 84 22 4 25-70 48-71 24-1 27 75 48 71 19-4 24-58 32-86 7-25 23-44 19-74-4-31-25-51-52-48-19 2-30 13-49 13-21 0-37-15-59-11Z" fill="url(#planToothFill)" stroke="#75B9E3" strokeWidth="3" />
            <path d="M77 77c15-15 41-10 56-3" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="8" opacity=".8" />
            <ellipse cx="142" cy="144" rx="110" ry="33" fill="none" stroke="#3998D0" strokeWidth="2" opacity=".45" transform="rotate(-19 142 144)" />
            <ellipse cx="142" cy="144" rx="110" ry="33" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity=".7" transform="rotate(18 142 144)" />
            <circle cx="228" cy="86" r="5" fill="#FFFFFF" /><circle cx="48" cy="191" r="3" fill="#75B9E3" />
          </svg>
        </section>
      </main>
      <div className="absolute bottom-[4vh] left-[6.2vw] h-[0.34vw] w-[7vw] rounded-full bg-[#75B9E3]" />
    </div>
  );
}
