import { faqs } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function FAQ() {
  return (
    <section className="bg-slate-50 py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Quick answers before you get in touch."
        />
        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group bg-white rounded-xl border border-slate-200 p-4 sm:p-5"
            >
              <summary className="cursor-pointer font-semibold text-sm sm:text-base flex justify-between items-center gap-3 list-none">
                <span>{f.q}</span>
                <span className="shrink-0 text-[var(--brand)] group-open:rotate-45 transition text-xl">+</span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}