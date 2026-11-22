const base = import.meta.env.BASE_URL;

export default function AltayDent() {
  return (
    <div className="deck-slide relative h-screen w-screen overflow-hidden">
      <div className="cover-wash absolute inset-0" />
      <div className="cover-rail absolute left-[6.2vw] top-[7.4vh] flex items-center gap-[1.05vw]">
        <svg viewBox="0 0 54 58" className="h-[3.8vw] w-[3.6vw]" aria-hidden="true">
          <path d="M27 4C17 4 8 11 8 23c0 8 4 13 7 20 3 8 4 12 8 12 5 0 4-16 9-16s4 16 9 16c4 0 5-8 8-16 3-7 7-12 7-20C56 8 47 4 38 4c-4 0-7 3-11 3s-7-3-10-3Z" transform="translate(-5 0)" fill="#E5F2FA" stroke="#2386C1" strokeWidth="2.2" />
          <path d="M15 18c5-5 12-4 17-2" fill="none" stroke="#75B9E3" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="cover-brand font-display">Altay Dent</span>
      </div>

      <main className="cover-main absolute inset-x-[6.2vw] top-[19vh] bottom-[8vh] grid grid-cols-[1.06fr_.94fr] items-center gap-[3vw]">
        <section className="relative z-10 flex flex-col items-start">
          <h1 className="deck-display max-w-[51vw] text-[5.55vw] text-[#253746]">Altay Dent</h1>
          <p className="mt-[2.3vh] max-w-[40vw] text-[2.25vw] font-medium leading-[1.35] text-[#607687]">Сайт семейной стоматологии в Астане</p>
          <div className="mt-[4.4vh] flex items-center gap-[1.1vw]">
            <span className="h-[0.55vw] w-[0.55vw] rounded-full bg-[#3998D0]" />
            <p className="text-[2vw] font-semibold text-[#253746]">ул. Александра Бараева, 14</p>
          </div>
          <div className="mt-[7vh] h-[0.32vw] w-[8vw] rounded-full bg-[#75B9E3]" />
        </section>

        <section className="cover-screen relative h-[70vh] w-full overflow-hidden rounded-[2.2vw] border border-[#D2E8F5] bg-white">
          <div className="cover-screen-top absolute inset-x-0 top-0 flex h-[8vh] items-center border-b border-[#E5F2FA] px-[2vw]">
            <svg viewBox="0 0 54 58" className="h-[2.2vw] w-[2.1vw]" aria-hidden="true">
              <path d="M27 4C17 4 8 11 8 23c0 8 4 13 7 20 3 8 4 12 8 12 5 0 4-16 9-16s4 16 9 16c4 0 5-8 8-16 3-7 7-12 7-20C56 8 47 4 38 4c-4 0-7 3-11 3s-7-3-10-3Z" transform="translate(-5 0)" fill="#E5F2FA" stroke="#2386C1" strokeWidth="2.2" />
            </svg>
            <span className="ml-[0.65vw] text-[1.5vw] font-extrabold tracking-[-0.04em] text-[#253746]">Altay <span className="text-[#2386C1]">Dent</span></span>
          </div>
          <div className="cover-screen-body absolute inset-x-[2.3vw] bottom-[3.4vh] top-[11vh] grid grid-cols-[1.04fr_.96fr] items-center">
            <div className="relative z-10">
              <h2 className="deck-display max-w-[24vw] text-[2.55vw] text-[#253746]">Здоровая улыбка начинается с понятного плана лечения</h2>
              <p className="mt-[2.2vh] max-w-[22vw] text-[2vw] font-medium leading-[1.45] text-[#607687]">Стоматологическая помощь для взрослых и детей</p>
              <span className="mt-[2.5vh] inline-block h-[0.32vw] w-[6vw] rounded-full bg-[#2386C1]" />
            </div>
            <div className="tooth-stage relative grid h-full place-items-center">
              <span className="tooth-halo absolute h-[24vw] w-[24vw] rounded-full" />
              <svg viewBox="0 0 280 300" className="relative z-10 w-[16vw]" aria-hidden="true">
                <defs>
                  <linearGradient id="coverToothFill" x1="40" y1="30" x2="220" y2="270" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" /><stop offset=".55" stopColor="#E5F2FA" /><stop offset="1" stopColor="#75B9E3" />
                  </linearGradient>
                  <radialGradient id="coverToothAura"><stop stopColor="#75B9E3" stopOpacity=".48" /><stop offset="1" stopColor="#75B9E3" stopOpacity="0" /></radialGradient>
                </defs>
                <ellipse cx="144" cy="157" rx="132" ry="128" fill="url(#coverToothAura)" />
                <path d="M78 57c-24 4-39 26-39 54 0 30 14 43 22 68 8 27 10 80 30 84 22 4 25-70 48-71 24-1 27 75 48 71 19-4 24-58 32-86 7-25 23-44 19-74-4-31-25-51-52-48-19 2-30 13-49 13-21 0-37-15-59-11Z" fill="url(#coverToothFill)" stroke="#75B9E3" strokeWidth="3" />
                <path d="M77 77c15-15 41-10 56-3" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="8" opacity=".8" />
                <ellipse cx="142" cy="144" rx="110" ry="33" fill="none" stroke="#3998D0" strokeWidth="2" opacity=".45" transform="rotate(-19 142 144)" />
                <ellipse cx="142" cy="144" rx="110" ry="33" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity=".7" transform="rotate(18 142 144)" />
              </svg>
            </div>
          </div>
        </section>
      </main>
      <div className="cover-bottom absolute bottom-[3.8vh] left-[6.2vw] right-[6.2vw] deck-rule" />
    </div>
  );
}
