import Image from "next/image";
import { featuredServices } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

export default function FeaturedServices() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <SectionTitle
        title="What We Build"
        subtitle="Core solutions that connect your machines, people and business data."
      />

      <div className="space-y-12 md:space-y-20">
        {featuredServices.map((s, i) => (
          <div
            key={s.title}
            className="grid gap-6 md:gap-10 md:grid-cols-2 items-center"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-[var(--brand)]">
                0{i + 1}
              </span>
              <h3 className="mt-1 text-2xl md:text-3xl font-bold">{s.title}</h3>
              <p className="mt-3 text-slate-600">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-slate-700">
                    <span className="text-[var(--brand)]">✔</span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button href="/contact" variant="outline">Discuss This</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}