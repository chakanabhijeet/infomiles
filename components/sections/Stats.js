import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="bg-[var(--brand)]">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center text-white">
        {stats.map((s) => (
          <div key={s.label} className="px-1">
            <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold break-words">{s.value}</p>
            <p className="mt-1 text-xs sm:text-sm text-indigo-100">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}