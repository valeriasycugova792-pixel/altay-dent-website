export default function ComfortCare() {
  return (
    <div className="deck-slide relative h-screen w-screen overflow-hidden">
      <main className="absolute inset-x-[6.2vw] top-[8vh] bottom-[7vh] grid grid-cols-[.94fr_1.06fr] items-center gap-[3vw]">
        <section className="relative z-10 flex h-full flex-col justify-center">
          <h1 className="deck-display max-w-[49vw] text-[3.75vw] text-[#253746]">Понятная стоматология с заботой о вашем комфорте</h1>
          <ul className="mt-[4.2vh] flex flex-col gap-[2.4vh]">
            <li className="flex items-start gap-[1.1vw]">
              <span className="mt-[0.75vw] h-[0.68vw] w-[0.68vw] shrink-0 rounded-full bg-[#3998D0]" />
              <span className="deck-body">Врач объясняет возможные решения понятным языком</span>
            </li>
            <li className="flex items-start gap-[1.1vw]">
              <span className="mt-[0.75vw] h-[0.68vw] w-[0.68vw] shrink-0 rounded-full bg-[#3998D0]" />
              <span className="deck-body">Внимание к вопросам пациента на каждом этапе</span>
            </li>
            <li className="flex items-start gap-[1.1vw]">
              <span className="mt-[0.75vw] h-[0.68vw] w-[0.68vw] shrink-0 rounded-full bg-[#3998D0]" />
              <span className="deck-body">Команда клиники и фотографии врачей</span>
            </li>
          </ul>
          <div className="mt-[3.5vh] h-[0.32vw] w-[7vw] rounded-full bg-[#75B9E3]" />
        </section>
        <section className="comfort-photo-wrap relative h-[77vh]">
          <div className="comfort-photo absolute inset-x-0 top-0 h-[57vh] overflow-hidden rounded-[1.7vw]">
            <img src={`${import.meta.env.BASE_URL}images/dentist-at-work.webp`} crossOrigin="anonymous" alt="" className="h-full w-full object-cover object-center" />
          </div>
          <div className="doctor-strip absolute inset-x-[1.2vw] bottom-[1vh] grid h-[22vh] grid-cols-3 gap-[1vw]">
            <div className="doctor-portrait overflow-hidden rounded-[1vw] border-[0.38vw] border-white">
              <img src={`${import.meta.env.BASE_URL}images/doctor-1.webp`} crossOrigin="anonymous" alt="" className="h-full w-full object-cover object-[center_35%]" />
            </div>
            <div className="doctor-portrait overflow-hidden rounded-[1vw] border-[0.38vw] border-white">
              <img src={`${import.meta.env.BASE_URL}images/doctor-2.webp`} crossOrigin="anonymous" alt="" className="h-full w-full object-cover object-[center_35%]" />
            </div>
            <div className="doctor-portrait overflow-hidden rounded-[1vw] border-[0.38vw] border-white">
              <img src={`${import.meta.env.BASE_URL}images/doctor-3.webp`} crossOrigin="anonymous" alt="" className="h-full w-full object-cover object-[center_35%]" />
            </div>
          </div>
        </section>
      </main>
      <div className="absolute left-0 top-[8vh] h-[84vh] w-[0.7vw] rounded-r-full bg-[#E5F2FA]" />
    </div>
  );
}
