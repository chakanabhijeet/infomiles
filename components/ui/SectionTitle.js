export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">{title}</h2>
      {subtitle && <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600">{subtitle}</p>}
    </div>
  );
}