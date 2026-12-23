import Image from "next/image";

type OriginCardProps = {
  name: string;
  region: string;
  image: string;
  roast: string;
  description: string;
  tags: string[];
  price: string;
  score: string;
};

export default function OriginCard({
  name,
  region,
  image,
  roast,
  description,
  tags,
  price,
  score,
}: OriginCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-800 bg-stone-900">
      {/* Coffee Image */}
      <div className="relative h-40">
        <Image
          src={`${process.env.NODE_ENV === "production" ? "/roastcraft" : ""}${image}`}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />

        {/* Roast Badge */}
        <span className="absolute left-4 top-3 rounded-full border border-amber-500/30 bg-stone-950/80 px-3 py-1 text-[10px] font-semibold text-amber-400">
          {roast}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-4">
        <p className="mb-1 text-[10px] font-semibold tracking-wider text-amber-500">
          {region}
        </p>

        <h3 className="mb-2 text-base font-bold text-white">{name}</h3>

        <p className="mb-3 text-[10px] leading-5 text-stone-400">
          {description}
        </p>

        {/* Flavor Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-stone-800 px-2 py-1 text-[9px] text-stone-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price and Score */}
        <div className="flex items-center justify-between border-t border-stone-800 pt-3">
          <div>
            <span className="text-sm font-bold text-white">{price}</span>
            <span className="ml-1 text-[9px] text-stone-500">/ 340g</span>
          </div>

          <span className="text-[10px] font-bold text-amber-400">
            {score} pts
          </span>
        </div>
      </div>
    </article>
  );
}
