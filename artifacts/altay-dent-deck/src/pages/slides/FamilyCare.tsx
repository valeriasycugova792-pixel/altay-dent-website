export default function FamilyCare() {
  return (
    <div className="deck-slide relative h-screen w-screen overflow-hidden">
      <div className="absolute left-0 top-0 h-[19vh] w-full bg-[#E5F2FA]" />
      <main className="absolute inset-x-[6.2vw] top-[8vh] bottom-[7vh] flex flex-col">
        <h1 className="deck-display max-w-[74vw] text-[4vw] text-[#253746]">Стоматологическая помощь для всей семьи</h1>
        <div className="mt-[4vh] h-[29vh] w-full overflow-hidden rounded-[1.5vw]">
          <img src={`${import.meta.env.BASE_URL}images/clinic-interior.webp`} crossOrigin="anonymous" alt="" className="h-full w-full object-cover object-center" />
        </div>
        <div className="family-service-row mt-[3.5vh] grid h-[24vh] grid-cols-3 gap-[1.5vw]">
          <article className="family-service-card family-service-blue flex flex-col justify-between rounded-[1.3vw] p-[1.7vw]">
            <span className="family-card-icon grid h-[3.8vw] w-[3.8vw] place-items-center rounded-full bg-white/20">
              <svg viewBox="0 0 48 48" className="h-[2.25vw] w-[2.25vw]" fill="none" aria-hidden="true"><path d="M24 6c-8 0-14 5-14 13 0 6 3 9 5 14 2 6 2 10 6 10 3 0 3-12 7-12s4 12 7 12c4 0 4-6 6-12 2-5 5-8 5-14 0-8-6-13-14-13-3 0-5 2-8 2s-5-2-8-2Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg>
            </span>
            <p className="deck-body font-semibold">Лечение зубов</p>
          </article>
          <article className="family-service-card flex flex-col justify-between rounded-[1.3vw] border border-[#D6EAF5] bg-white p-[1.7vw]">
            <span className="family-card-icon grid h-[3.8vw] w-[3.8vw] place-items-center rounded-full bg-[#E5F2FA] text-[#2386C1]">
              <svg viewBox="0 0 48 48" className="h-[2.25vw] w-[2.25vw]" fill="none" aria-hidden="true"><path d="M24 39S8 29 8 18c0-6 4-10 9-10 3 0 6 2 7 5 2-3 4-5 8-5 5 0 9 4 9 10 0 11-17 21-17 21Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg>
            </span>
            <p className="deck-body font-semibold">Детская стоматология</p>
          </article>
          <article className="family-service-card flex flex-col justify-between rounded-[1.3vw] border border-[#D6EAF5] bg-[#E5F2FA] p-[1.7vw]">
            <span className="family-card-icon grid h-[3.8vw] w-[3.8vw] place-items-center rounded-full bg-white text-[#2386C1]">
              <svg viewBox="0 0 48 48" className="h-[2.25vw] w-[2.25vw]" fill="none" aria-hidden="true"><path d="m24 5 3.4 12.1L40 21l-12.6 3.8L24 37l-3.6-12.2L8 21l12.4-3.9L24 5Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><path d="m38 31 1.8 5.5L45 38l-5.2 1.6L38 45l-1.8-5.4L31 38l5.2-1.5L38 31Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
            </span>
            <p className="deck-body font-semibold">Профилактика и уход</p>
          </article>
        </div>
        <div className="mt-[4vh] flex items-center gap-[1.5vw]">
          <span className="h-[0.55vw] w-[0.55vw] shrink-0 rounded-full bg-[#3998D0]" />
          <p className="deck-body font-semibold text-[#2386C1]">Задайте вопрос → обсудим варианты → выберите следующий шаг</p>
        </div>
      </main>
    </div>
  );
}
