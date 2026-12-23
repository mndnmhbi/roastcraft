import Image from "next/image";

type HeroProps = {
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
};

export default function Hero({ image, eyebrow, title, subtitle }: HeroProps) {
  return (
    <section className="relative flex min-h-[500px] items-center overflow-hidden">
      {/* Background Image */}
      <Image
        src={`${process.env.NODE_ENV === "production" ? "/roastcraft" : ""}${image}`}
        alt="RoastCraft specialty coffee"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-stone-950/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[840px] px-5 pt-16">
        <span className="mb-5 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[10px] font-semibold tracking-widest text-amber-400">
          {eyebrow}
        </span>

        <h1 className="mb-4 max-w-xl whitespace-pre-line text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
          {title}
        </h1>

        <p className="max-w-md text-sm leading-6 text-stone-300 md:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
