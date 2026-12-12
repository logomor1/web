import beinleumi from "@/assets/banks/bank-beinleumi.png.asset.json";
import discount from "@/assets/banks/bank-discount.png.asset.json";
import hapoalim from "@/assets/banks/bank-hapoalim.png.asset.json";
import jerusalem from "@/assets/banks/bank-jerusalem.png.asset.json";
import leumi from "@/assets/banks/bank-leumi.png.asset.json";
import mercantile from "@/assets/banks/bank-mercantile.png.asset.json";
import mizrahi from "@/assets/banks/bank-mizrahi-tefahot.png.asset.json";

const BANKS = [
  { name: "בנק הפועלים", src: hapoalim.url, width: 500, height: 83 },
  { name: "בנק לאומי", src: leumi.url, width: 500, height: 492 },
  { name: "מזרחי טפחות", src: mizrahi.url, width: 500, height: 190 },
  { name: "בנק דיסקונט", src: discount.url, width: 500, height: 182 },
  { name: "הבנק הבינלאומי", src: beinleumi.url, width: 500, height: 88 },
  { name: "בנק מרכנתיל", src: mercantile.url, width: 500, height: 213 },
  { name: "בנק ירושלים", src: jerusalem.url, width: 500, height: 100 },
] as const;

export function BanksSection() {
  return (
    <section id="banks" className="scroll-mt-20 bg-secondary py-16">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="mb-10 text-center text-3xl font-bold text-brand md:text-4xl">
          הבנקים שאנחנו עובדים איתם
        </h2>
        <ul className="flex flex-wrap justify-center gap-4">
          {BANKS.map((bank) => (
            <li
              key={bank.name}
              className="grid h-24 w-40 place-items-center rounded-xl border border-border bg-background px-5 py-4 sm:w-44"
            >
              <img
                src={bank.src}
                alt={bank.name}
                width={bank.width}
                height={bank.height}
                loading="lazy"
                decoding="async"
                className="max-h-14 w-auto max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
