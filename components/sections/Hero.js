import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-24 grid gap-8 md:gap-12 md:grid-cols-2 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-[var(--brand)] text-xs font-semibold uppercase tracking-widest">
            IoT • Software • Web • Design
          </span>
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            From factory floor to{" "}
            <span className="text-[var(--brand)]">cloud dashboard</span>
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-600">
            Infomiles builds industrial-grade IoT systems, custom software and
            full-stack applications that help businesses automate, monitor and
            grow.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button href="/contact" className="w-full sm:w-auto">Start a Project</Button>
            <Button href="/services" variant="outline" className="w-full sm:w-auto">Explore Services</Button>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <span>✅ Custom-built solutions</span>
            <span>✅ Hardware + software</span>
            <span>✅ Post-launch support</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white">
            <Image
              src="/images/home/hero.webp"
              alt="IoT dashboard and industrial software by Infomiles"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3 sm:hidden">
            <div className="bg-white rounded-xl shadow-sm px-3.5 py-2.5 border border-slate-100">
              <p className="text-[11px] text-slate-500">Live monitoring</p>
              <p className="text-sm font-bold text-[var(--brand)]">24/7 Real-time data</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm px-3.5 py-2.5 border border-slate-100">
              <p className="text-[11px] text-slate-500">Delivery</p>
              <p className="text-sm font-bold text-[var(--brand)]">End-to-end</p>
            </div>
          </div>
          <div className="hidden sm:block absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg px-4 py-3 border border-slate-100">
            <p className="text-xs text-slate-500">Live monitoring</p>
            <p className="font-bold text-[var(--brand)]">24/7 Real-time data</p>
          </div>
          <div className="hidden sm:block absolute -top-5 -right-5 bg-white rounded-xl shadow-lg px-4 py-3 border border-slate-100">
            <p className="text-xs text-slate-500">Delivery</p>
            <p className="font-bold text-[var(--brand)]">End-to-end</p>
          </div>
        </div>
      </div>
    </section>
  );
}