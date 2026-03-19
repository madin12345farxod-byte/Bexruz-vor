const mainLeftFields = [
  "Фамилия",
  "Отчество",
  "Место рождения",
  "Номер паспорта",
  "Адрес жительства",
  "Образование",
  "Код подразделения",
];

const mainRightFields = [
  "Имя",
  "Дата рождения",
  "Серия паспорта",
  "Кем и когда выдан",
  "Телефон",
  "Специальность",
  "СНИЛС",
];

const thirdLeftFields = [
  "Фамилия",
  "Отчество",
  "Место рождения",
  "Номер паспорта",
  "Адрес жительства",
  "Код подразделения",
];

const thirdRightFields = [
  "Имя",
  "Дата рождения",
  "Серия паспорта",
  "Кем и когда выдан",
  "Телефон",
];

function LogoBadge({ large = false }) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-[18px] border border-[#3f7fb3] bg-[#23272d] text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)]
      ${large ? "h-[86px] w-[230px]" : "h-[30px] w-[82px] rounded-[8px]"}`}
    >
      <div
        className={`absolute -top-2 left-1/2 -translate-x-1/2 rounded-full border border-[#5eb1eb] bg-[#23272d]
        ${large ? "h-8 w-16" : "h-3 w-6"}`}
      />
      <div
        className={`absolute inset-x-2 bottom-1 rounded-full border border-[#5eb1eb]/60
        ${large ? "h-[10px]" : "h-[4px]"}`}
      />
      <span
        className="relative z-10 font-black italic tracking-tight text-white"
        style={{
          fontSize: large ? "36px" : "10px",
          textShadow: "0 2px 0 rgba(0,0,0,0.2)",
        }}
      >
        Driving<span className="text-[#5eb1eb]">Skul</span>
      </span>
    </div>
  );
}

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none">
      <path
        d="M31.9 9C19.8 9 10 18.7 10 30.9c0 4.1 1.1 8.1 3.3 11.6L9.5 55l12.9-3.6a21.8 21.8 0 0 0 9.5 2.2c12.1 0 21.9-9.8 21.9-21.9C53.8 18.7 44 9 31.9 9Z"
        stroke="white"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 21.5c1-.9 2.6-.8 3.4.2l3 3.6c.7.9.8 2.2.2 3.1l-1.2 1.8c1.4 2.6 3.6 4.9 6.3 6.4l1.7-1.3c.9-.7 2.2-.6 3.1.1l3.8 3c1 .8 1.1 2.3.3 3.4-1.5 1.8-4.1 2.6-6.4 1.9-4.6-1.5-8.8-4.4-12.2-7.9-3.4-3.4-6.2-7.5-7.5-12.1-.6-2.3.2-4.8 2-6.4Z"
        fill="white"
      />
    </svg>
  );
}

function PhoneMiniIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M7.2 4.9c.5-.5 1.2-.6 1.8-.2l2 1.2c.6.4.9 1.1.7 1.8l-.4 1.5a12 12 0 0 0 3.5 3.5l1.5-.4c.7-.2 1.4.1 1.8.7l1.2 2c.4.6.3 1.4-.2 1.8l-1.1 1.1c-.8.8-2 1.1-3.1.8-2.2-.7-4.4-2.2-6.4-4.1-1.9-2-3.3-4.1-4-6.3-.3-1.1 0-2.3.8-3.1l1-1.2Z"
        stroke="white"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarkerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M12 21s6-5.7 6-11a6 6 0 1 0-12 0c0 5.3 6 11 6 11Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CalendarMini() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#c1c1c1]" fill="none">
      <rect x="4" y="5" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 3.8v3M16 3.8v3M4 9.2h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Field({ placeholder, hasIcon = false }) {
  return (
    <div className="relative">
      <input
        readOnly
        placeholder={placeholder}
        className="h-[34px] w-full rounded-[12px] border border-[#7d7d7d] bg-white px-4 text-[12px] text-[#333] outline-none placeholder:text-[11px] placeholder:text-[#8a8a8a]"
      />
      {hasIcon && (
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          <CalendarMini />
        </div>
      )}
    </div>
  );
}

function StepLine() {
  return (
    <div className="mx-auto mt-7 flex w-full max-w-[640px] items-center gap-4">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#59aee7] text-[30px] font-black leading-none text-white">
          1
        </div>
        <div className="h-[3px] w-[270px] bg-[#59aee7]" />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4a4a4a] text-[30px] font-black leading-none text-white">
          2
        </div>
        <div className="h-[3px] w-[240px] bg-[#4a4a4a]" />
      </div>
    </div>
  );
}

function CategoryRow() {
  return (
    <div className="mt-4 flex items-center gap-5 text-[13px] text-[#5d5d5d]">
      <span className="text-[12px]">Категория:</span>

      <label className="flex items-center gap-2">
        <span className="inline-block h-4 w-4 rounded-full border border-[#cbcbcb]" />
        <span className="text-[34px] leading-none text-[#2f2f2f]">A</span>
      </label>

      <label className="flex items-center gap-2">
        <span className="inline-block h-4 w-4 rounded-full border border-[#cbcbcb]" />
        <span className="text-[34px] leading-none text-[#2f2f2f]">B</span>
      </label>
    </div>
  );
}

function ContinueButton() {
  return (
    <button className="h-[34px] min-w-[122px] rounded-full bg-[#59aee7] px-6 text-[11px] font-bold uppercase tracking-[0.08em] text-white shadow-sm">
      продолжить
    </button>
  );
}

function FormSection({ title, leftFields, rightFields }) {
  return (
    <section className="mx-auto w-full max-w-[980px] px-6 pt-14">
      <div className="mb-8 flex justify-center">
        <div className="relative inline-block pl-5">
          <span className="absolute left-0 top-[4px] h-[14px] w-[14px] border-l-[4px] border-t-[4px] border-[#59aee7]" />
          <h2 className="text-center text-[50px] font-black uppercase tracking-[0.01em] text-[#2f2f2f]">
            {title}
          </h2>
        </div>
      </div>

      <StepLine />

      <div className="mx-auto mt-10 grid max-w-[640px] grid-cols-2 gap-x-10">
        <div className="space-y-5">
          {leftFields.map((item) => (
            <Field key={item} placeholder={item} />
          ))}
          <CategoryRow />
        </div>

        <div className="space-y-5">
          {rightFields.map((item) => (
            <Field key={item} placeholder={item} hasIcon={item === "Дата рождения"} />
          ))}

          <div className="flex justify-end pt-10">
            <ContinueButton />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Form() {
  const ribbonText = Array.from({ length: 8 }, () => "УЧИСЬ С ДРАЙВИНГСКУЛ");

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f3f3f3] text-[#2f2f2f]">
      <header className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-10 pt-8 text-[13px] text-[#8a8a8a]">
        <div className="flex items-center gap-10">
          <a href="/">
            <LogoBadge />
          </a>

          <a href="tel:+79940000266" className="font-semibold tracking-[0.12em] text-[#444]">
            +7 994 0000 266
          </a>
        </div>

        <nav className="flex items-center gap-10">
          <a href="/" className="transition hover:text-[#2f2f2f]">
            Категория B
          </a>
          <a href="/" className="transition hover:text-[#2f2f2f]">
            Цена
          </a>
          <a href="/" className="transition hover:text-[#2f2f2f]">
            Контакты
          </a>
          <a href="/" className="transition hover:text-[#2f2f2f]">
            Записаться
          </a>
          <a href="/" className="transition hover:text-[#2f2f2f]">
            Документы
          </a>
        </nav>

        <a href="/" className="border-b border-[#9d9d9d] pb-[2px] text-[#7c7c7c]">
          Лицензия
        </a>
      </header>

      <main>
        <FormSection
          title="ФОРМА ЗАПИСИ В АВТОШКОЛУ"
          leftFields={mainLeftFields}
          rightFields={mainRightFields}
        />

        <section className="mt-16 bg-[#262a2f] py-10">
          <div className="mx-auto flex max-w-[1280px] items-center justify-center gap-7 px-6 text-center text-white">
            <WhatsappIcon />
            <h3 className="text-[54px] font-black uppercase tracking-[0.015em]">
              ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ В WHATSAPP
            </h3>
          </div>
        </section>

        <div className="pt-14">
          <section className="mx-auto w-full max-w-[980px] px-6">
            <div className="mb-8 flex justify-center">
              <div className="relative inline-block pl-5">
                <span className="absolute left-0 top-[4px] h-[14px] w-[14px] border-l-[4px] border-t-[4px] border-[#59aee7]" />
                <h2 className="text-center text-[40px] font-black uppercase tracking-[0.01em] text-[#2f2f2f]">
                  ТРЕТЬЕ ЛИЦО
                </h2>
              </div>
            </div>

            <StepLine />

            <div className="mx-auto mt-10 grid max-w-[640px] grid-cols-2 gap-x-10">
              <div className="space-y-5">
                {thirdLeftFields.map((item) => (
                  <Field key={item} placeholder={item} />
                ))}
              </div>

              <div className="space-y-5">
                {thirdRightFields.map((item) => (
                  <Field key={item} placeholder={item} hasIcon={item === "Дата рождения"} />
                ))}

                <CategoryRow />

                <div className="flex justify-end pt-4">
                  <ContinueButton />
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="relative mt-20">
          <div className="relative h-[360px] overflow-hidden bg-[#262a2f]">
            <div className="absolute left-1/2 top-0 h-[92px] w-[220vw] -translate-x-1/2 -rotate-[1.3deg] bg-white" />

            <div className="absolute left-1/2 top-[32px] flex w-[220vw] -translate-x-1/2 -rotate-[1.3deg] justify-around px-10 text-[15px] font-medium uppercase tracking-[0.04em] text-[#3c3c3c]">
              {ribbonText.map((text, i) => (
                <span key={i} className="whitespace-nowrap">
                  {text}
                </span>
              ))}
            </div>

            <div className="absolute left-1/2 top-[18px] h-[340px] w-[70%] min-w-[900px] -translate-x-1/2 rotate-[1deg] bg-[#59aee7] shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
              <div className="absolute left-1/2 top-[52px] -translate-x-1/2">
                <LogoBadge large />
              </div>

              <div className="absolute left-1/2 top-[154px] -translate-x-1/2">
                <a
                  href="tel:+79940000266"
                  className="flex h-[54px] min-w-[250px] items-center justify-center gap-3 rounded-full border border-white/80 px-8 text-[28px] font-bold tracking-[0.08em] text-white"
                >
                  <PhoneMiniIcon />
                  <span>+7 994 0000 266</span>
                </a>
              </div>

              <div className="absolute left-1/2 top-[238px] grid w-[88%] -translate-x-1/2 grid-cols-4 gap-6 text-white">
                {[
                  ["Спортивная", "ул. Спортивная 4"],
                  ["Эгершельд", "ул. Верхнепортовая 38 (Феско-Холл)"],
                  ["Центр", "ул. Алеутская 28"],
                  ["Столетие", "ул. Проспект 100-летия Владивостоку 20"],
                ].map(([title, address]) => (
                  <div key={title} className="text-center">
                    <div className="mb-2 flex justify-center text-white">
                      <MarkerIcon />
                    </div>
                    <h4 className="text-[15px] font-bold">{title}</h4>
                    <p className="mt-1 text-[10px] leading-[1.35] text-white/95">{address}</p>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-[72px] left-1/2 h-px w-[84%] -translate-x-1/2 bg-white/70" />

              <div className="absolute bottom-[46px] left-1/2 flex w-[84%] -translate-x-1/2 items-center justify-between text-[10px] text-white/90">
                <span>Доступны звонки, Telegram, WhatsApp</span>

                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/70 text-[9px]">
                    vk
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/70 text-[9px]">
                    tg
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/70 text-[9px]">
                    wa
                  </span>
                </div>

                <span>Создано сайта MADE IN</span>
              </div>

              <p className="absolute bottom-[18px] left-1/2 -translate-x-1/2 text-center text-[10px] text-white/90">
                Автошкола "Драйвингскул" ЧОУ ДПО "УМЦ Эгершельд"
              </p>
            </div>
          </div>

          <div className="relative h-[500px] overflow-hidden bg-[#d6e5ee]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(120,170,120,0.25),transparent_18%),radial-gradient(circle_at_72%_28%,rgba(180,200,120,0.18),transparent_16%),radial-gradient(circle_at_80%_72%,rgba(130,180,120,0.16),transparent_14%),linear-gradient(180deg,#dce9ef_0%,#d6e5ee_100%)]" />

            <svg
              viewBox="0 0 1400 500"
              className="absolute inset-0 h-full w-full opacity-70"
              preserveAspectRatio="none"
            >
              <path
                d="M0 110C120 135 220 95 320 120C430 148 520 175 640 158C760 141 845 92 965 104C1078 116 1183 163 1400 126"
                stroke="#c6b56d"
                strokeWidth="5"
                fill="none"
              />
              <path
                d="M0 250C112 242 173 218 268 245C362 272 410 308 517 301C625 294 705 240 812 250C915 260 1005 312 1122 295C1230 279 1316 232 1400 215"
                stroke="#d3c27c"
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M1100 0C1050 150 1005 210 1040 500"
                stroke="#f8f6ea"
                strokeWidth="10"
                fill="none"
              />
              <path
                d="M860 0C820 160 790 260 810 500"
                stroke="#f8f6ea"
                strokeWidth="10"
                fill="none"
              />
              <path
                d="M300 0C270 150 248 260 265 500"
                stroke="#f8f6ea"
                strokeWidth="8"
                fill="none"
              />
            </svg>

            {[
              { top: "22%", left: "68%" },
              { top: "36%", left: "73%" },
              { top: "49%", left: "64%" },
              { top: "58%", left: "75%" },
              { top: "67%", left: "60%" },
              { top: "74%", left: "71%" },
            ].map((item, index) => (
              <div
                key={index}
                className="absolute"
                style={{ top: item.top, left: item.left }}
              >
                <div className="relative -translate-x-1/2 -translate-y-1/2">
                  <div className="absolute left-1/2 top-full h-8 w-[2px] -translate-x-1/2 bg-[#2f2f2f]" />
                  <LogoBadge />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}