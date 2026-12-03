export default function SectionHeading({
  index,
  label,
  title,
  intro,
  tone = 'dark',
  className = '',
  titleClassName = '',
}) {
  const isLight = tone === 'light'

  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        {index ? (
          <span
            className={`font-mono text-[10px] tracking-[0.18em] ${
              isLight ? 'text-[#5c6658]' : 'text-mute-2'
            }`}
          >
            {index}
          </span>
        ) : null}
        <span className={`h-px w-8 ${isLight ? 'bg-[#12151b]/25' : 'bg-line'}`} />
        <span className={`eyebrow ${isLight ? 'text-[#4e5a4c]' : 'text-mute'}`}>{label}</span>
      </div>

      <h2
        className={`mt-6 text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.03] tracking-[-0.045em] ${
          isLight ? 'text-[#11141a]' : 'text-cream'
        } ${titleClassName}`}
      >
        {title}
      </h2>

      {intro ? (
        <p
          className={`mt-6 max-w-2xl text-[1.02rem] leading-[1.75] ${
            isLight ? 'text-[#555f52]' : 'text-mute'
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}
