type Stat = {
  value: string;
  label: string;
};

type StatsBarProps = {
  stats: Stat[];
};

export default function StatsBar({ stats }: StatsBarProps) {
  return (
    <section className="mx-auto w-full max-w-[840px] px-5">
      <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-stone-800 bg-stone-900 md:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center border-b border-stone-800 px-3 py-6 text-center last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <span className="mb-1 text-2xl font-bold text-amber-500">
              {stat.value}
            </span>

            <span className="text-[10px] text-stone-400">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
