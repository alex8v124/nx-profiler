export default function SectionHeading({
  kicker,
  title,
  description,
  inverted = false,
}: {
  kicker: string;
  title: string;
  description: string;
  inverted?: boolean;
}) {
  return (
    <div
      className={`mb-10 border-l-2 pl-4 sm:pl-5 ${
        inverted ? 'border-[#7bb0ff]' : 'border-primary'
      }`}
    >
      <div
        className={`font-mono text-[11px] font-semibold uppercase tracking-[0.13em] ${
          inverted ? 'text-[#9cc2ff]' : 'text-primary'
        }`}
      >
        {kicker}
      </div>
      <h2
        className={`mt-2 font-headline text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.04em] ${
          inverted ? 'text-white' : 'text-foreground'
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-3 max-w-2xl text-sm sm:text-base leading-relaxed ${
          inverted ? 'text-[#c1cfe5]' : 'text-muted-foreground'
        }`}
      >
        {description}
      </p>
    </div>
  );
}
