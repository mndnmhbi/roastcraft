type ProcessStepProps = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
};

export default function ProcessStep({
  number,
  eyebrow,
  title,
  description,
}: ProcessStepProps) {
  return (
    <article className="flex gap-5 rounded-xl border border-stone-800 bg-stone-900 p-6">
      {/* Step Number */}
      <div className="shrink-0">
        <span className="text-3xl font-bold text-amber-500">{number}</span>
      </div>

      {/* Step Content */}
      <div>
        <p className="mb-2 text-[9px] font-bold tracking-widest text-amber-500">
          {eyebrow}
        </p>

        <h3 className="mb-2 text-sm font-bold text-white">{title}</h3>

        <p className="text-xs leading-[1.7] text-stone-400">{description}</p>
      </div>
    </article>
  );
}
