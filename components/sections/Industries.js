import { Caveat } from "next/font/google";
import { industries } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

const handwrittenFont = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default function Industries({ handwritten = false }) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      {handwritten ? (
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[var(--brand)] text-xs font-semibold uppercase tracking-widest mb-3">
            Across Every Sector
          </span>
          <h2
            className={`${handwrittenFont.className} text-4xl sm:text-5xl md:text-6xl font-bold tracking-wide leading-tight bg-gradient-to-r from-slate-900 via-[var(--brand)] to-violet-600 bg-clip-text text-transparent pb-1`}
          >
            We are ready to serve
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 280 18"
            fill="none"
            className="mx-auto mt-1 w-48 sm:w-56 md:w-64 h-4"
          >
            <path
              d="M4 13 C 70 3, 180 3, 276 11"
              stroke="url(#serve-underline)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M65 15 C 125 10, 185 10, 235 14"
              stroke="url(#serve-underline)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.5"
            />
            <defs>
              <linearGradient
                id="serve-underline"
                x1="0"
                y1="0"
                x2="280"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#4f46e5" />
                <stop offset="1" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
          </svg>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600">
            Solutions shaped by the real needs of each sector.
          </p>
        </div>
      ) : (
        <SectionTitle
          title="Industries We Serve"
          subtitle="Solutions shaped by the real needs of each sector."
        />
      )}
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((i) => (
          <div
            key={i.title}
            className="p-4 sm:p-5 rounded-xl border border-slate-200 hover:border-[var(--brand)] hover:shadow-md transition"
          >
            <div className="text-3xl">{i.icon}</div>
            <h3 className="mt-3 font-semibold">{i.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}