export default function ConvenientSite() {
  return (
    <div className="deck-slide relative h-screen w-screen overflow-hidden">
      <div className="absolute bottom-0 right-0 top-0 w-[31vw] bg-[#E5F2FA]" />
      <main className="absolute inset-x-[6.2vw] top-[8vh] bottom-[7vh]">
        <h1 className="deck-display max-w-[72vw] text-[4.2vw] text-[#253746]">Сайт, которым удобно пользоваться</h1>
        <div className="site-list mt-[5vh] grid grid-cols-[1.1fr_.9fr] gap-[4vw]">
          <ul className="flex flex-col gap-[3.25vh]">
            <li className="site-list-item flex items-start gap-[1.2vw]">
              <span className="site-list-mark mt-[0.45vw] grid h-[2vw] w-[2vw] shrink-0 place-items-center rounded-full bg-[#E5F2FA] text-[#2386C1]">
                <svg viewBox="0 0 20 20" className="h-[1vw] w-[1vw]" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="deck-body">Адаптация для компьютера, планшета и смартфона</span>
            </li>
            <li className="site-list-item flex items-start gap-[1.2vw]">
              <span className="site-list-mark mt-[0.45vw] grid h-[2vw] w-[2vw] shrink-0 place-items-center rounded-full bg-[#E5F2FA] text-[#2386C1]">
                <svg viewBox="0 0 20 20" className="h-[1vw] w-[1vw]" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="deck-body">Навигация по разделам и мобильное меню</span>
            </li>
            <li className="site-list-item flex items-start gap-[1.2vw]">
              <span className="site-list-mark mt-[0.45vw] grid h-[2vw] w-[2vw] shrink-0 place-items-center rounded-full bg-[#E5F2FA] text-[#2386C1]">
                <svg viewBox="0 0 20 20" className="h-[1vw] w-[1vw]" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="deck-body">Форма записи проверяет данные и готовит SMS для клиники</span>
            </li>
          </ul>
          <div className="flex flex-col gap-[3.25vh]">
            <div className="site-list-item flex items-start gap-[1.2vw]">
              <span className="site-list-mark mt-[0.45vw] grid h-[2vw] w-[2vw] shrink-0 place-items-center rounded-full bg-[#E5F2FA] text-[#2386C1]">
                <svg viewBox="0 0 20 20" className="h-[1vw] w-[1vw]" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="deck-body">Нажатие на телефон открывает звонок, адрес — карту</span>
            </div>
            <div className="contact-panel flex min-h-[19vh] items-end rounded-[1.45vw] bg-[#2386C1] p-[2vw]">
              <p className="deck-display max-w-[31vw] text-[2.3vw] leading-[1.3] text-white">Altay Dent · Астана · +7 702 907-40-06</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-[0.5vh] left-0 h-[0.32vw] w-[7vw] rounded-full bg-[#75B9E3]" />
      </main>
    </div>
  );
}
