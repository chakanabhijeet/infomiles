import Image from "next/image";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[var(--brand)]">
      <Image
        src="/images/home/cta-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div className="relative max-w-4xl mx-auto px-4 py-14 md:py-20 text-center text-white">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Ready to build something smart?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-indigo-100">
          Tell us about your idea, machine or business problem. We reply within 24 hours.
        </p>
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Button href="/contact" variant="light" className="w-full sm:w-auto">Get in Touch</Button>
          <Button href="/services" variant="outline" className="w-full sm:w-auto !border-white !text-white hover:!bg-white hover:!text-[var(--brand)]">
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
}