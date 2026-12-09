import { aboutData } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Values() {
  return (
    <section className="bg-slate-50 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          title="What We Stand For"
          subtitle="The principles behind every project we take on."
        />
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aboutData.values.map((v) => (
            <div
              key={v.title}
              className="p-5 sm:p-6 bg-white rounded-xl border border-slate-200 hover:border-[var(--brand)] hover:shadow-md transition"
            >
              <div className="text-3xl">{v.icon}</div>
              <h3 className="mt-3 font-semibold text-lg">{v.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}