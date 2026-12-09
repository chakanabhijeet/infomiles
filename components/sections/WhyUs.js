import Image from "next/image";
import { whyUs } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function WhyUs() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <SectionTitle
        title="Why Choose Infomiles"
        subtitle="A technology partner that understands both machines and software."
      />
      <div className="grid gap-8 md:gap-12 md:grid-cols-2 items-center">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-200">
          <Image
            src="/images/home/why-us.webp"
            alt="Infomiles team collaborating on a project"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-5">
          {whyUs.map((w) => (
            <div key={w.title} className="flex gap-4">
              <div className="shrink-0 h-10 w-10 rounded-full bg-indigo-100 text-[var(--brand)] flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-semibold">{w.title}</h3>
                <p className="text-sm text-slate-600">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}