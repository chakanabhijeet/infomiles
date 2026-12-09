import { process } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Process() {
  return (
    <section className="bg-slate-50 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          title="How We Work"
          subtitle="A simple, transparent process from idea to launch."
        />
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-4">
          {process.map((p) => (
            <div key={p.step} className="p-5 sm:p-6 bg-white rounded-xl border border-slate-200">
              <span className="text-2xl sm:text-3xl font-extrabold text-[var(--brand)]">
                {p.step}
              </span>
              <h3 className="mt-2.5 sm:mt-3 font-semibold text-lg">{p.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}