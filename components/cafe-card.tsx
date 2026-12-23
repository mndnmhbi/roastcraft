type CafeCardProps = {
  area: string;
  name: string;
  address: string;
  hours: string;
  tags: string[];
};

export default function CafeCard({
  area,
  name,
  address,
  hours,
  tags,
}: CafeCardProps) {
  return (
    <article className="rounded-xl border border-stone-800 bg-stone-900 p-5">
      {/* Cafe Area */}
      <p className="mb-3 text-[9px] font-bold tracking-widest text-amber-500">
        {area}
      </p>

      {/* Cafe Name */}
      <h3 className="mb-2 text-sm font-bold text-white">{name}</h3>

      {/* Address */}
      <p className="mb-3 whitespace-pre-line text-[10px] leading-5 text-stone-400">
        {address}
      </p>

      {/* Amenities */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-stone-800 px-2 py-1 text-[9px] text-stone-300"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Opening Hours */}
      <div className="border-t border-stone-800 pt-3">
        <p className="text-[9px] text-stone-500">{hours}</p>
      </div>
    </article>
  );
}
