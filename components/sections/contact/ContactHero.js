import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-20 grid gap-8 md:gap-10 md:grid-cols-2 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-[var(--brand)] text-xs font-semibold uppercase tracking-widest">
            Contact Us
          </span>
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Let&apos;s build something{" "}
            <span className="text-[var(--brand)]">great together</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600">
            Have an idea, a machine to connect or a system to improve? Share a
            few details and we will reply within 24 hours with next steps.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <span>✅ Free consultation</span>
            <span>✅ Reply within 24 hours</span>
            <span>✅ Your details stay confidential</span>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white">
          <Image
            src="/images/contact/contact.webp"
            alt="Talk to the Infomiles team"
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