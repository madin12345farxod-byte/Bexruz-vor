import React from "react";

// ─── Navbar ────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-[1100px] mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 40 40" className="w-8 h-8">
              <circle cx="20" cy="20" r="19" fill="#1a2a4a" />
              <path d="M10 25 Q20 8 30 25" stroke="#fff" strokeWidth="2" fill="none" />
              <circle cx="20" cy="20" r="3" fill="#2196F3" />
            </svg>
          </div>
          <span className="text-[13px] font-semibold text-gray-800 leading-tight">
            +7 994 0000 346
          </span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6 text-[13px] text-gray-700">
          <a href="#" className="hover:text-[#2196F3] transition">Категория В</a>
          <a href="#" className="hover:text-[#2196F3] transition">Цена</a>
          <a href="#" className="hover:text-[#2196F3] transition">Контакты</a>
          <a href="#" className="hover:text-[#2196F3] transition">Записаться</a>
          <a href="#" className="hover:text-[#2196F3] transition">Документы</a>
          <a href="#" className="hover:text-[#2196F3] transition">Лицензия</a>
        </nav>

        <button className="hidden md:block bg-[#2196F3] text-white text-[12px] px-4 py-2 rounded hover:bg-blue-600 transition font-medium">
          Записаться
        </button>
      </div>
    </header>
  );
}

// ─── Unsplash image helper ──────────────────────────────────────────────────
const IMGS = {
  // Парусная яхта на воде (без людей)
  sailing: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80",
  // Гидроцикл на воде (без людей)
  jetski: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80",
  // Учебный класс / штурвал катера (без людей)
  classroom: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=600&q=80",
  // Яхт-клуб / катер на воде (без людей)
  yacht: "https://images.unsplash.com/photo-1493539947810-5e4f9e08ba55?w=600&q=80",
};

// ─── Main page ─────────────────────────────────────────────────────────────
export default function AutoschoolPage() {
  return (
    <div className="w-full font-sans bg-white min-h-screen">
      <Navbar />

      {/* ── Section 1: ГИМС certificate ─────────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <p className="text-gray-800 text-[15px] font-medium leading-relaxed mb-4">
            Государственное удостоверение на право управления маломерным судном:
          </p>
          <ul className="text-gray-700 text-[14px] space-y-1 mb-5">
            <li>→ гидроцикл</li>
            <li>→ катер</li>
            <li>→ парусная яхта</li>
            <li>→ другие маломерные суда</li>
          </ul>
          <p className="text-gray-500 text-[13px] leading-relaxed mb-6">
            Аттестация ГИМС действует на всей территории Российской Федерации и
            позволяет управлять маломерными судами длиной до 20 метров, без
            ограничения по мощности двигателя, с количеством людей на борту до
            12 человек.
          </p>
          <button className="bg-[#2196F3] text-white text-[13px] px-6 py-2.5 rounded hover:bg-blue-600 transition font-medium">
            ЗАПИСАТЬСЯ НА КУРС
          </button>
        </div>
        <div className="flex-shrink-0">
          <div className="w-[280px] h-[280px] md:w-[320px] md:h-[320px] rounded-full overflow-hidden shadow-lg">
            <img src={IMGS.sailing} alt="Парусная яхта" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* ── WhatsApp Banner ─────────────────────────────────────────────── */}
      <section className="w-full bg-[#1f1f1f] py-5">
        <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-center gap-4">
          <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 24 24" fill="#25D366">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
          </svg>
          <span className="text-white text-[18px] md:text-[22px] font-bold tracking-widest uppercase">
            Получить консультацию в WhatsApp
          </span>
        </div>
      </section>

      {/* ── Section 2: What can you manage ──────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-shrink-0">
          <img src={IMGS.jetski} alt="Гидроцикл" className="w-[340px] md:w-[420px] object-contain drop-shadow-xl" />
        </div>
        <div className="flex-1">
          <h2 className="text-[22px] md:text-[27px] font-extrabold text-gray-900 uppercase leading-tight mb-6">
            ГДЕ И ЧЕМ Я СМОГУ<br />УПРАВЛЯТЬ ПОСЛЕ<br />КУРСА?
          </h2>
          <div className="space-y-5">
            {[
              { title: "Моторное судно", desc: "до 20 метров со стационарным или подвесным мотором без ограничения по мощности." },
              { title: "Гидроцикл", desc: "скоростное персональное водное транспортное средство." },
              { title: "Парусное судно", desc: "яхта до 20 метров, которое использует парус и силу ветра для движения." },
            ].map((item) => (
              <div key={item.title}>
                <p className="text-[#2196F3] font-bold text-[13px] uppercase tracking-wide mb-1">{item.title}</p>
                <p className="text-gray-600 text-[13px] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Water routes table ──────────────────────────────────────────── */}
      <section className="w-full bg-[#181828] py-10">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-600">
            {[
              { title: "Внутренние водные пути (ВВП)", desc: "судоходные реки и озёра, где действуют правила судоходства по внутренним водным путям" },
              { title: "Внутренние водные пути (ВП)", desc: "не судоходные реки и озёра" },
              { title: "Морские пути (МП)", desc: "внутренние и территориальные моря. В данной категории также относятся водоёмы, которые не являются нормой, но где действуют правила судоходства, как на морских путях." },
            ].map((col) => (
              <div key={col.title} className="text-center px-6 py-6">
                <p className="text-white font-bold text-[13px] uppercase tracking-wide mb-3">{col.title}</p>
                <p className="text-gray-400 text-[12px] leading-relaxed">{col.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 3: Theoretical classes ─────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h3 className="text-gray-800 text-[18px] font-semibold leading-snug mb-2">
            Теоретические занятия<br />проходят в учебно-методическом центре
          </h3>
          <p className="text-[#2196F3] font-bold text-[16px] mb-1">«ЭГЕРШЕЛЬД»</p>
          <p className="text-gray-900 text-[16px] font-bold mb-4">ОТ 23 900 ₽</p>
          <p className="text-gray-500 text-[13px] leading-relaxed mb-2">
            Программа зависит от выбранных категорий прав и состоит из 8 лекций —
            все обучение займет около 2 месяцев
          </p>
          <p className="text-gray-400 text-[12px] mb-6">
            📍 Эгершельд<br />ул. Набережная улица, 1А. Образовательная
          </p>
          <button className="bg-[#2196F3] text-white text-[13px] px-6 py-2.5 rounded hover:bg-blue-600 transition font-medium">
            ОСТАВИТЬ ЗАЯВКУ
          </button>
        </div>
        <div className="flex-shrink-0">
          <div className="w-[260px] h-[260px] md:w-[300px] md:h-[300px] rounded-full overflow-hidden shadow-lg">
            <img src={IMGS.classroom} alt="Учебный класс" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* ── ЭГЕРШЕЛЬД Banner ────────────────────────────────────────────── */}
      <section className="w-full bg-[#1f1f1f] py-5">
        <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between gap-6">
          <span className="text-white text-[15px] md:text-[20px] font-bold uppercase tracking-wide">
            Учебно – методический центр Эгершельд
          </span>
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <div className="text-white text-right">
              <p className="text-[12px] font-bold uppercase">Эгершельд</p>
              <p className="text-[10px] text-gray-400 uppercase">Учебно-методический центр</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 4: Practical classes ────────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-shrink-0">
          <div className="w-[260px] h-[260px] md:w-[300px] md:h-[300px] rounded-full overflow-hidden shadow-lg">
            <img src={IMGS.yacht} alt="Яхт-клуб" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-gray-800 text-[18px] font-semibold leading-snug mb-3">
            Практические занятия проходят на базе самого большого яхт-клуба на
            Дальнем Востоке —{" "}
            <span className="text-[#2196F3]">«Семь футов».</span>
          </h3>
          <p className="text-gray-500 text-[13px] leading-relaxed mb-2">
            А также тренировки на воде на катере или парусной яхте — время
            подбирается индивидуально. На практических занятиях, например,
            научитесь управлять судном — это поможет вам сдать аттестацию в ГИМС.
          </p>
          <p className="text-gray-400 text-[12px] mb-6">
            📍 Эгершельд<br />ул. Набережная улица, 1А. Образовательная
          </p>
          <button className="border border-gray-400 text-gray-700 text-[13px] px-6 py-2.5 rounded hover:bg-gray-100 transition font-medium">
            УЗНАТЬ СТОИМОСТЬ
          </button>
        </div>
      </section>

      {/* ── Contact section ─────────────────────────────────────────────── */}
      <section className="w-full bg-[#f4f6f8] py-12">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <h2 className="text-gray-900 text-[22px] font-extrabold uppercase mb-2">
            Свяжитесь с нами прямо сейчас!
          </h2>
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="text-gray-500 text-[14px]">МЫ В</span>
            <span className="text-[#2196F3] text-[14px] font-semibold tracking-wide">СОЦИАЛЬНЫХ СЕТЯХ</span>
            {[
              { bg: "#229ED9", label: "TG", icon: <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg> },
              { bg: "#25D366", label: "WA", icon: <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg> },
              { bg: "#4C75A3", label: "VK", icon: <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.049-1.714-1.033-1.01-1.49-.93-1.49-.93s-.27.028-.27.5v1.554c0 .5-.157.59-1.49.59-2.074 0-4.104-1.37-5.657-3.897C4.91 10.523 4.47 8.524 4.47 8.524s-.03-.268.2-.268h1.746c.41 0 .56.185.71.616 0 0 .873 2.797 2.376 4.225.49.474 1.15.64 1.15.64s.42.055.42-.48V9.617c-.055-.938-.52-.942-.52-.942s-.26-.04-.26-.27c0-.214.18-.27.335-.27h2.74c.355 0 .453.2.453.59v3.206s.27.215.64-.086c.83-.81 1.68-2.565 1.68-2.565.165-.385.465-.67.898-.67h1.744c.518 0 .566.328.453.59-.32.723-1.758 2.775-1.758 2.775-.27.385-.177.497-.027.69.1.13.715.773.715.773.73.735 1.21 1.35 1.21 1.93 0 .472-.27.65-.69.65z"/></svg> },
            ].map((s) => (
              <div key={s.label} className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition" style={{ backgroundColor: s.bg }}>
                {s.icon}
              </div>
            ))}
          </div>

          {/* Contact card */}
          <div className="bg-white border border-gray-200 rounded-xl px-8 py-6 text-left shadow-sm">
            <h4 className="text-[#2196F3] text-[16px] font-bold mb-4">Контакты</h4>
            <div className="flex flex-col md:flex-row gap-6 text-[13px] text-gray-700">
              <div className="flex items-start gap-2">
                <span className="text-base">📞</span>
                <span>+7 (831) 423-76-76</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-base">📍</span>
                <span>ул. Верхнепортовая 28<br /><span className="text-gray-400">(Нижне-Базар)</span></span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-base">✉️</span>
                <span>drivingschoolvl@mail.ru</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
