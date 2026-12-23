type FeatureCardProps = {
  number: string;
  title: string;
  description: string;
  meta: string;
};

export default function FeatureCard({
  number,
  title,
  description,
  meta,
}: FeatureCardProps) {
  return (
    <div className="rounded-xl border border-stone-800 bg-stone-900 p-6">
      {/* Card Number */}
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10">
        <span className="text-xs font-bold text-amber-400">{number}</span>
      </div>

      {/* Card Title */}
      <h3 className="mb-2 text-sm font-semibold text-white">{title}</h3>

      {/* Card Description */}
      <p className="mb-4 text-xs leading-[1.7] text-stone-400">{description}</p>

      {/* Card Meta */}
      <span className="text-[10px] font-semibold text-amber-500">{meta}</span>
    </div>
  );
}
