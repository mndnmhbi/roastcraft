type QuoteBannerProps = {
  quote: string;
  author?: string;
};

export default function QuoteBanner({ quote, author }: QuoteBannerProps) {
  return (
    <section className="mx-auto max-w-[840px] px-5 py-10">
      <div className="rounded-xl border border-amber-500/30 bg-stone-900 px-6 py-10 text-center md:px-12">
        {/* Quote Text */}
        <blockquote className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-stone-100 md:text-xl">
          “{quote}”
        </blockquote>

        {/* Quote Author */}
        {author && (
          <p className="mt-5 text-xs font-semibold tracking-widest text-amber-500">
            {author}
          </p>
        )}
      </div>
    </section>
  );
}
