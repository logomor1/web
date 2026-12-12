import { createFileRoute } from "@tanstack/react-router";

import logo from "@/assets/lego-logo.png.asset.json";
import { BanksSection } from "@/components/BanksSection";
import { ContactForm, WHATSAPP_NUMBER, whatsappLink } from "@/components/ContactForm";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { GLOSSARY, PROCESS_STEPS } from "@/lib/site-content";

const TITLE = "לגו משכנתאות | ייעוץ משכנתאות ומחשבון משכנתא";
const DESCRIPTION =
  'ייעוץ וליווי משכנתאות אישי, מו"מ חזק מול הבנקים, מחשבון משכנתא לפי מסלולים ומעקב לאורך כל חיי ההלוואה.';

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HIGHLIGHTS = [
  ["חברת בוטיק", "הבעלים בעצמם מלווים אתכם, ואתם מקבלים יחס אישי."],
  [
    "מעקב לכל חיי ההלוואה",
    "השוק משתנה והריביות מתעדכנות. אנחנו בודקים את המשכנתא שלכם כל שנה־שנתיים.",
  ],
  ["מבפנים, בשבילכם", "עבדנו בתוך הבנקים ומכירים את כל הסודות שמאחורי המקלדת."],
] as const;

const FOUNDERS = [
  {
    initial: "ס",
    name: "סטפני מרטין",
    role: "בעלים ומייסדת",
    paragraphs: [
      "את הדרך שלי בתחום התחלתי כיועצת משכנתאות במזרחי טפחות. טיפלתי במאות בקשות למשכנתא ולמדתי איך הבנק בוחן כל בקשה, מה משפיע על התנאים שהוא מציע ואיך מונחים שנשמעים מסובכים משפיעים על הסכום שתשלמו לאורך השנים.",
      "בהמשך עבדתי באחת מחברות ייעוץ המשכנתאות המובילות בארץ, מול כל הבנקים וגופי המימון. היום אני בונה עבורכם תמהיל שמתאים לתקציב שלכם, משווה הצעות ומנהלת בשמכם את המשא ומתן. גם אם כבר קיבלתם סירוב מהבנק, אבדוק אילו אפשרויות עדיין פתוחות בפניכם.",
      "חשוב לי שתבינו מה אתם בוחרים ולמה, ושתרגישו בטוחים בהחלטה. אני מלווה אתכם באופן אישי, מהשיחה הראשונה ועד קבלת המשכנתא.",
    ],
  },
  {
    initial: "א",
    name: "אברהם חג'ג'",
    role: "בעלים ומייסד",
    paragraphs: [
      "עבדתי תקופה כיועץ משכנתאות בכיר בבנק, וקיבלתי החלטות לטובת הבנק, כי זה חלק מהתפקיד. הבנתי שזה כבר לא בשבילי: במקום לעזור לבנק להרוויח, אני רוצה לעזור לכם לחסוך.",
      "לאחר מכן ליוויתי מאות לקוחות בחברת ייעוץ משכנתאות מהמובילות בתחום, מול כל הבנקים וגופי המימון, כדי למצות את כל האפשרויות עבור הלקוח.",
      'הקמתי את לגו כדי לתת ייעוץ וליווי אישי: תכנון אסטרטגי ומו"מ חזק מול הבנקים, משכנתא שמתאימה לכם כמו כפפה ליד, וליווי לרכישת דירה גם ללא הון עצמי מלא.',
    ],
  },
] as const;

const CONTACTS = [
  { name: "סטפני", phone: "0543237558", whatsapp: "972543237558" },
  { name: "אברהם", phone: "0532746006", whatsapp: "972532746006" },
] as const;

const NAV = [
  ["#about", "מי אנחנו"],
  ["#process", "התהליך"],
  ["#calculator", "מחשבון משכנתא"],
  ["#terms", "מילון מונחים"],
] as const;

function HouseOutline({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 135 V55 L60 15 L100 47 V25 H108 V54 L115 60 V72 L106 80 V95 L98 103 L106 111 L98 119 L106 127 L98 135" />
    </svg>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <img
            src={logo.url}
            alt="לגו משכנתאות"
            width={850}
            height={385}
            fetchPriority="high"
            className="h-12 w-auto"
          />
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-brand-light">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-brand-light"
          >
            לשיחת ייעוץ
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <HouseOutline className="pointer-events-none absolute -left-10 bottom-0 h-[420px] text-brand-light/20" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="mb-4 font-medium text-brand-light">
              מרכיבים לך את המשכנתא · חלק אחר חלק
            </p>
            <h1 className="text-4xl font-extrabold leading-tight text-brand md:text-6xl">
              היועצים של הבנק דואגים לרווחי הבנק.
              <span className="block text-brand-light">אנחנו דואגים שאתה תרוויח.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
              ייעוץ, ליווי ותכנון אסטרטגיה מותאמת אישית ללקיחת משכנתא, בצורה המיטבית והפשוטה ביותר.
              אנחנו מנהלים בשבילכם מו"מ חזק מול ועדות האשראי, ומסבירים בגובה העיניים את המילים
              המסובכות שבזכותן הבנק מתעשר.
            </p>
          </div>
          <div
            id="contact"
            className="relative scroll-mt-24 rounded-2xl border border-border bg-card p-7 shadow-lg"
          >
            <h2 className="mb-1 text-2xl font-bold text-brand">בואו נבנה לכם משכנתא</h2>
            <p className="mb-5 text-sm text-muted-foreground">
              השאירו פרטים ונחזור אליכם לשיחת היכרות
            </p>
            <ContactForm compact />
          </div>
        </div>
      </section>

      <section className="bg-brand py-14 text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-3">
          {HIGHLIGHTS.map(([title, text]) => (
            <div key={title} className="border-r-2 border-brand-light pr-5">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 opacity-85">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h2 className="text-3xl font-bold text-brand md:text-4xl">משכנתא שמתאימה לחיים שלכם</h2>
        <p className="mt-6 text-lg leading-relaxed text-foreground/80">
          משכנתא היא אחת ההחלטות הכלכליות הגדולות שתקבלו. בין הריביות, המסלולים והטפסים, קל ללכת
          לאיבוד. בלגו משכנתאות אנחנו עושים סדר, מסבירים בגובה העיניים מה כל בחירה אומרת עבורכם,
          ודואגים שתדעו מה קורה בכל שלב. כבר מהשיחה הראשונה יהיה לכם עם מי להתייעץ, גם כשעולות
          שאלות בדרך.
        </p>
      </section>

      <section id="about" className="scroll-mt-20 bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-10 text-center text-3xl font-bold text-brand md:text-4xl">נעים להכיר</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {FOUNDERS.map((f) => (
              <article key={f.name} className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="mb-5 flex items-center gap-4">
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-secondary text-2xl font-bold text-brand">
                    {f.initial}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-brand">{f.name}</h3>
                    <p className="text-sm text-muted-foreground">{f.role}</p>
                  </div>
                </div>
                <div className="space-y-3 leading-relaxed text-foreground/85">
                  {f.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="mb-3 text-center text-3xl font-bold text-brand md:text-4xl">
          איך עובד התהליך?
        </h2>
        <p className="mb-12 text-center text-muted-foreground">שמונה חלקים, משכנתא אחת שלמה</p>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-light font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 font-bold text-brand">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="calculator" className="scroll-mt-20 bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-3 text-center text-3xl font-bold text-brand md:text-4xl">
            מחשבון משכנתא
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
            הרכיבו תמהיל ממסלולים שונים ובדקו מה יהיה ההחזר החודשי. במסלולים צמודים אפשר להוסיף גם
            מדד שנתי צפוי.
          </p>
          <MortgageCalculator />
        </div>
      </section>

      <section id="terms" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="mb-3 text-center text-3xl font-bold text-brand md:text-4xl">מילון מונחים</h2>
          <p className="mb-10 text-center text-muted-foreground">
            המילים שהבנק משתמש בהן, בגובה העיניים
          </p>
          <div className="grid gap-3">
            {GLOSSARY.map((item) => (
              <details
                key={item.term}
                className="group rounded-xl border border-border bg-card px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-brand">
                  {item.term}
                  <span className="text-brand-light transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-foreground/80">{item.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="mb-2 text-center text-3xl font-bold text-brand">
          מוכנים להרכיב את המשכנתא שלכם?
        </h2>
        <p className="mb-8 text-center text-muted-foreground">השאירו פרטים, ונחזור אליכם בהקדם</p>
        <ContactForm />
      </section>

      <BanksSection />

      <footer className="relative overflow-hidden border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pt-12 pb-24 md:grid-cols-3">
          <img
            src={logo.url}
            alt="לגו משכנתאות"
            width={850}
            height={385}
            loading="lazy"
            className="h-20 w-auto"
          />
          <div className="space-y-2">
            {CONTACTS.map((c) => (
              <p key={c.name}>
                <span className="font-bold text-brand">{c.name}: </span>
                <a href={`tel:${c.phone}`} className="hover:text-brand-light" dir="ltr">
                  {c.phone}
                </a>{" "}
                ·{" "}
                <a
                  href={whatsappLink(c.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-light hover:underline"
                >
                  וואטסאפ
                </a>
              </p>
            ))}
            <p>
              <span className="font-bold text-brand">אינסטגרם: </span>
              <a
                href="https://instagram.com/lego.mortgage"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-light"
                dir="ltr"
              >
                lego.mortgage
              </a>
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            © לגו משכנתאות. מרכיבים לך את המשכנתא חלק אחר חלק.
          </p>
        </div>
      </footer>

      <a
        href={whatsappLink(WHATSAPP_NUMBER)}
        target="_blank"
        rel="noreferrer"
        aria-label="וואטסאפ"
        className="fixed bottom-5 left-5 z-30 rounded-full bg-brand px-5 py-3 font-bold text-primary-foreground shadow-lg hover:bg-brand-light"
      >
        דברו איתנו בוואטסאפ
      </a>
    </div>
  );
}
