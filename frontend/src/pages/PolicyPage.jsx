export default function PolicyPage({ title, updatedAt, sections }) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
          GS CAKES &amp; SWEETS
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mt-2">
          {title}
        </h1>
        <p className="text-xs text-[#4A2C2A]/60 mt-2">
          Last updated: {updatedAt}
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#4A2C2A]/10 shadow-sm space-y-6">
        {sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-serif text-xl font-bold text-[#4A2C2A]">
              {sec.heading}
            </h2>
            <p className="text-sm text-[#4A2C2A]/80 mt-2 leading-relaxed">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
