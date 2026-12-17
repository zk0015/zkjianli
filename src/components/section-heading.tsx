interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-clay-700">
        <span className="font-serif text-sm tracking-normal">{index}</span>
        <span aria-hidden="true" className="h-px w-7 bg-clay-500/70" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-espresso-950 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-espresso-600">
          {description}
        </p>
      ) : null}
    </div>
  )
}
