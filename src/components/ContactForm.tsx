import { useState, type FormEvent } from "react";

export const WHATSAPP_NUMBER = "972532746006";

export function whatsappLink(number: string, text?: string) {
  return text ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : `https://wa.me/${number}`;
}

const TOPICS = [
  "רכישת דירה",
  "מחזור משכנתא",
  "רכישה ללא הון עצמי מלא",
  "קיבלתי סירוב מהבנק",
  "אחר",
] as const;

const field =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-hidden focus:ring-2 focus:ring-brand-light";

// Sends the details as a WhatsApp message to the owner, as on the original page.
export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError("נא למלא שם");
    if (!/^0\d{8,9}$/.test(phone.replace(/[-\s]/g, ""))) return setError("נא למלא מספר טלפון תקין");
    setError("");
    const text = `שלום, אני ${name.trim()}. אשמח לשיחת ייעוץ בנושא: ${topic}. טלפון: ${phone}`;
    window.open(whatsappLink(WHATSAPP_NUMBER, text), "_blank");
  };

  const wide = compact ? "" : "sm:col-span-2";

  return (
    <form onSubmit={onSubmit} className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
      <input
        aria-label="שם מלא"
        placeholder="שם מלא"
        className={field}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        aria-label="טלפון"
        placeholder="טלפון"
        inputMode="tel"
        dir="rtl"
        className={field}
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <select
        aria-label="נושא הפנייה"
        className={`${field} ${wide}`}
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      >
        {TOPICS.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      {error && (
        <p role="alert" className={`text-sm font-medium text-destructive ${wide}`}>
          {error}
        </p>
      )}
      <button
        className={`rounded-lg bg-brand px-6 py-3 font-bold text-primary-foreground transition hover:bg-brand-light ${wide}`}
      >
        שלחו לי פרטים לשיחת ייעוץ
      </button>
    </form>
  );
}
