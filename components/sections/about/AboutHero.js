import Image from "next/image";
import Button from "@/components/ui/Button";
import { aboutData } from "@/lib/data";

export default function AboutHero() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-24 grid gap-8 md:gap-12 md:grid-cols-2 items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--brand)]">
            About Infomiles
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            We connect machines, software and people
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600">{aboutData.intro}</p>

          <ul className="mt-5 sm:mt-6 grid gap-2 sm:grid-cols-2">
            {aboutData.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-slate-700">
                <span className="text-[var(--brand)]">✔</span>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button href="/contact" className="w-full sm:w-auto">Work With Us</Button>
            <Button href="/services" variant="outline" className="w-full sm:w-auto">Our Services</Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white">
          <Image
            src="/images/about/about-hero.webp"
            alt="Infomiles technology studio"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}