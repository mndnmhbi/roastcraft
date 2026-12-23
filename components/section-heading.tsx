type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-8 max-w-2xl px-5 text-center">
      {/* Eyebrow */}
      <span className="mb-3 block text-[10px] font-bold tracking-widest text-amber-500">
        {eyebrow}
      </span>

      {/* Main Title */}
      <h2 className="mb-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p className="mx-auto max-w-lg text-sm leading-6 text-stone-400">
          {description}
        </p>
      )}
    </div>
  );
}
