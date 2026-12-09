import { aboutData } from "@/lib/data";

export default function Story() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <div className="grid gap-8 lg:gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--brand)]">
            Our Story
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
            Technology that works where your business works
          </h2>
          <div className="mt-5 sm:mt-6 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {aboutData.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="p-6 rounded-2xl bg-[var(--brand)] text-white">
            <p className="text-xs uppercase tracking-widest text-indigo-200">Mission</p>
            <p className="mt-2 font-medium leading-relaxed">{aboutData.mission}</p>
          </div>
          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
            <p className="text-xs uppercase tracking-widest text-[var(--brand)]">Vision</p>
            <p className="mt-2 font-medium leading-relaxed text-slate-700">
              {aboutData.vision}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}