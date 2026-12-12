import { useRef, useState } from "react";

import {
  DEFAULT_ANNUAL_RATE,
  MAX_YEARS,
  TRACK_TYPES,
  calculateMix,
  isLinked,
  type TrackType,
} from "@/lib/mortgage";

type Row = {
  id: number;
  type: TrackType;
  amount: string;
  years: string;
  rate: string;
  index: string;
};

const MAX_TRACKS = 8;

const newRow = (id: number, type: TrackType, amount: string): Row => ({
  id,
  type,
  amount,
  years: "25",
  rate: String(DEFAULT_ANNUAL_RATE),
  index: "0",
});

const INITIAL_ROWS: Row[] = [
  newRow(1, "fixed_unlinked", "400000"),
  newRow(2, "variable_unlinked", "300000"),
  newRow(3, "prime", "300000"),
];

const toNumber = (value: string) => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
};

const shekels = (n: number) => `${Math.round(n).toLocaleString("en-US")} ₪`;

const field =
  "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-foreground outline-hidden focus:ring-2 focus:ring-brand-light";

export function MortgageCalculator() {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  const nextId = useRef(INITIAL_ROWS.length + 1);

  const update = (id: number, patch: Partial<Row>) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const addRow = () => {
    const id = nextId.current++;
    setRows((prev) => [...prev, newRow(id, "fixed_linked", "200000")]);
  };

  const result = calculateMix(
    rows.map((r) => ({
      type: r.type,
      amount: toNumber(r.amount),
      years: toNumber(r.years),
      annualRate: toNumber(r.rate),
      annualIndex: toNumber(r.index),
    })),
  );
  const paymentRises = result.maxPayment - result.firstPayment > 0.5;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="grid gap-4">
        {rows.map((row, i) => {
          const linked = isLinked(row.type);
          const track = result.tracks[i];
          return (
            <fieldset
              key={row.id}
              data-testid="track"
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <legend className="sr-only">מסלול {i + 1}</legend>
              <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <p className="min-w-0 font-bold text-brand">מסלול {i + 1}</p>
                {rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setRows((prev) => prev.filter((r) => r.id !== row.id))}
                    className="shrink-0 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-secondary hover:text-destructive"
                  >
                    הסרה
                  </button>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1 text-sm font-medium sm:col-span-2">
                  סוג המסלול
                  <select
                    className={field}
                    value={row.type}
                    onChange={(e) => update(row.id, { type: e.target.value as TrackType })}
                  >
                    {TRACK_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1 text-sm font-medium">
                  סכום (₪)
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={10000}
                    dir="ltr"
                    className={`${field} text-right`}
                    value={row.amount}
                    onChange={(e) => update(row.id, { amount: e.target.value })}
                  />
                </label>
                <label className="grid gap-1 text-sm font-medium">
                  תקופה (שנים)
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={MAX_YEARS}
                    step={1}
                    dir="ltr"
                    className={`${field} text-right`}
                    value={row.years}
                    onChange={(e) => update(row.id, { years: e.target.value })}
                  />
                </label>
                <label className="grid gap-1 text-sm font-medium">
                  ריבית שנתית (%)
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step={0.1}
                    dir="ltr"
                    className={`${field} text-right`}
                    value={row.rate}
                    onChange={(e) => update(row.id, { rate: e.target.value })}
                  />
                </label>
                {linked && (
                  <label className="grid gap-1 text-sm font-medium">
                    מדד שנתי צפוי (%)
                    <input
                      type="number"
                      inputMode="decimal"
                      step={0.1}
                      dir="ltr"
                      className={`${field} text-right`}
                      value={row.index}
                      onChange={(e) => update(row.id, { index: e.target.value })}
                    />
                  </label>
                )}
              </div>
              <p className="mt-4 text-sm text-foreground/75">
                החזר חודשי במסלול:{" "}
                <span className="font-bold text-brand" dir="ltr">
                  {shekels(track?.firstPayment ?? 0)}
                </span>
              </p>
            </fieldset>
          );
        })}
        {rows.length < MAX_TRACKS && (
          <button
            type="button"
            onClick={addRow}
            className="rounded-xl border-2 border-dashed border-brand-light/50 px-5 py-3 font-bold text-brand-light transition hover:border-brand-light hover:bg-card"
          >
            + הוספת מסלול
          </button>
        )}
      </div>

      <aside
        aria-label="סיכום המשכנתא"
        className="rounded-2xl bg-brand p-7 text-primary-foreground shadow-lg lg:sticky lg:top-24"
      >
        <p className="text-sm opacity-85">החזר חודשי ראשון</p>
        <p className="mt-1 text-4xl font-extrabold" dir="ltr" data-testid="first-payment">
          {shekels(result.firstPayment)}
        </p>
        <dl className="mt-6 grid gap-3 border-t border-primary-foreground/20 pt-5 text-sm">
          <SummaryRow label="סכום המשכנתא" value={shekels(result.totalAmount)} />
          <SummaryRow
            label="ריבית ממוצעת"
            value={`${result.averageRate.toFixed(2).replace(/\.?0+$/, "")}%`}
            testId="average-rate"
          />
          {paymentRises && (
            <SummaryRow label="החזר חודשי בשיא" value={shekels(result.maxPayment)} />
          )}
          <SummaryRow label="סך הריבית וההצמדה" value={shekels(result.totalCost)} />
          <SummaryRow label="סך כל ההחזר" value={shekels(result.totalPaid)} testId="total-paid" />
        </dl>
        <a
          href="#contact"
          className="mt-6 block rounded-lg bg-background px-5 py-3 text-center font-bold text-brand transition hover:bg-secondary"
        >
          רוצים תמהיל שמתאים לכם? דברו איתנו
        </a>
        <p className="mt-4 text-xs leading-relaxed opacity-75">
          החישוב להמחשה בלבד ואינו הצעה או ייעוץ. הוא לפי לוח שפיצר ומניח שהריבית והמדד שהוזנו
          נשארים קבועים לאורך כל התקופה. במסלולי פריים ומשתנה הריבית עשויה להשתנות.
        </p>
      </aside>
    </div>
  );
}

function SummaryRow({ label, value, testId }: { label: string; value: string; testId?: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
      <dt className="min-w-0 opacity-85">{label}</dt>
      <dd className="font-bold" dir="ltr" {...(testId ? { "data-testid": testId } : {})}>
        {value}
      </dd>
    </div>
  );
}
