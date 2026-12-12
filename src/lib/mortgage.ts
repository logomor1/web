// Mortgage maths for the calculator. Pure functions, no UI.

export type TrackType =
  | "fixed_unlinked"
  | "variable_unlinked"
  | "prime"
  | "fixed_linked"
  | "variable_linked";

export const TRACK_TYPES: readonly { id: TrackType; label: string; linked: boolean }[] = [
  { id: "fixed_unlinked", label: "קבועה לא צמודה", linked: false },
  { id: "variable_unlinked", label: "משתנה לא צמודה", linked: false },
  { id: "prime", label: "פריים", linked: false },
  { id: "fixed_linked", label: "קבועה צמודה", linked: true },
  { id: "variable_linked", label: "משתנה צמודה", linked: true },
];

/** Default yearly interest shown in every track, in percent. */
export const DEFAULT_ANNUAL_RATE = 4.7;
export const MAX_YEARS = 30;

export function isLinked(type: TrackType): boolean {
  return TRACK_TYPES.some((t) => t.id === type && t.linked);
}

export type TrackInput = {
  type: TrackType;
  amount: number;
  years: number;
  /** Yearly interest in percent. */
  annualRate: number;
  /** Expected yearly index (CPI) rise in percent. Only used on linked tracks. */
  annualIndex: number;
};

export type TrackResult = {
  firstPayment: number;
  maxPayment: number;
  totalPaid: number;
  /** Interest plus index linkage paid on top of the loan amount. */
  totalCost: number;
};

const EMPTY: TrackResult = { firstPayment: 0, maxPayment: 0, totalPaid: 0, totalCost: 0 };

/** Monthly payments on a Spitzer (equal payment) schedule; on linked tracks the balance rises with the index every month. */
function paymentSchedule(input: TrackInput): number[] {
  const months = Math.round(Math.min(input.years, MAX_YEARS) * 12);
  if (!(input.amount > 0) || months <= 0) return [];

  const monthlyRate = Math.max(input.annualRate, 0) / 100 / 12;
  const yearlyIndex = isLinked(input.type) ? input.annualIndex : 0;
  const monthlyIndex = Math.pow(1 + yearlyIndex / 100, 1 / 12) - 1;

  const payments: number[] = [];
  let balance = input.amount;
  for (let month = 0; month < months; month++) {
    balance *= 1 + monthlyIndex;
    const remaining = months - month;
    const payment =
      monthlyRate === 0
        ? balance / remaining
        : (balance * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -remaining));
    balance -= payment - balance * monthlyRate;
    payments.push(payment);
  }
  return payments;
}

function summarize(payments: readonly number[], amount: number): TrackResult {
  if (payments.length === 0) return EMPTY;
  const totalPaid = payments.reduce((s, p) => s + p, 0);
  return {
    firstPayment: payments[0] ?? 0,
    maxPayment: Math.max(...payments),
    totalPaid,
    totalCost: totalPaid - amount,
  };
}

export function calculateTrack(input: TrackInput): TrackResult {
  return summarize(paymentSchedule(input), input.amount);
}

export type MixResult = TrackResult & {
  totalAmount: number;
  /** Interest averaged by each track's share of the loan, in percent. */
  averageRate: number;
  tracks: TrackResult[];
};

export function calculateMix(inputs: readonly TrackInput[]): MixResult {
  const schedules = inputs.map(paymentSchedule);
  const tracks = inputs.map((input, i) => summarize(schedules[i] ?? [], input.amount));
  const valid = inputs.filter((t) => t.amount > 0);
  const totalAmount = valid.reduce((sum, t) => sum + t.amount, 0);
  const averageRate =
    totalAmount > 0 ? valid.reduce((sum, t) => sum + t.amount * t.annualRate, 0) / totalAmount : 0;

  // Tracks peak at different times, so the highest combined payment is found month by month.
  const combined: number[] = [];
  for (const schedule of schedules) {
    schedule.forEach((payment, month) => {
      combined[month] = (combined[month] ?? 0) + payment;
    });
  }
  const total = summarize(combined, 0);

  return {
    tracks,
    totalAmount,
    averageRate,
    firstPayment: total.firstPayment,
    maxPayment: total.maxPayment,
    totalPaid: total.totalPaid,
    totalCost: tracks.reduce((s, r) => s + (r.totalPaid > 0 ? r.totalCost : 0), 0),
  };
}
