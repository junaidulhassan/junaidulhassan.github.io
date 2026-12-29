// A small process diagram: horizontal on wide screens, vertical on narrow ones.
// `feedback` draws a return path from a later step to an earlier one.
export default function ProcessFigure({ number, steps, feedback, caption }) {
  const center = (index) => ((index + 0.5) / steps.length) * 100

  return (
    <figure className="mt-6 border-y border-line py-6">
      <ol className="flex flex-col gap-7 sm:flex-row sm:gap-0">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex-1 sm:px-3.5 sm:first:pl-0 sm:last:pr-0">
            <div className="flex h-full flex-col justify-center border border-[#b9bfc6] bg-white px-3 py-2.5 text-center">
              <span className="text-sm font-medium leading-snug text-ink">{step.title}</span>
              <span className="mt-0.5 text-[0.8125rem] leading-snug text-muted">{step.note}</span>
            </div>
            {index < steps.length - 1 && <Arrow />}
          </li>
        ))}
      </ol>

      {feedback && (
        <>
          <div aria-hidden="true" className="relative hidden h-9 sm:block">
            <div
              className="absolute top-1.5 h-5 border-x border-b border-accent"
              style={{
                left: `${center(feedback.to)}%`,
                right: `${100 - center(feedback.from)}%`,
              }}
            />
            <div
              className="absolute top-1 size-2 -translate-x-[3.5px] rotate-45 border-l border-t border-accent"
              style={{ left: `${center(feedback.to)}%` }}
            />
          </div>
          <p
            className="mt-4 text-center text-[0.8125rem] text-accent sm:mt-0"
            style={{ '--mid': `${(center(feedback.to) + center(feedback.from)) / 2}%` }}
          >
            <span className="sm:relative sm:left-[calc(var(--mid)-50%)]">
              {feedback.label}
              <span className="sm:sr-only">
                {`, returned from ${steps[feedback.from].title} to ${steps[feedback.to].title}`}
              </span>
            </span>
          </p>
        </>
      )}

      <figcaption className="mt-5 text-sm text-muted">
        <span className="font-medium text-ink">Figure {number}.</span> {caption}
      </figcaption>
    </figure>
  )
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 10"
      className="absolute left-1/2 top-[calc(100%+0.5rem)] h-2.5 w-6 -translate-x-1/2 translate-y-px rotate-90 text-[#7d858e] sm:left-auto sm:right-[-0.75rem] sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 sm:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M1 5h21M18 1.5 22 5l-4 3.5" />
    </svg>
  )
}
