import { Reveal } from "./reveal"

const PHASES = [
  {
    year: "Year 1",
    title: "Foundation",
    focus: "Reallocate, train, and reposition",
    actions: [
      "Reallocate marketing and loyalty investment toward the Trust & Premium segment without abandoning the other two segments",
      "Launch a service-quality training and staffing initiative in stores — a 1-point Service Quality improvement adds ₹5.87 lakh/month in store revenue, holding other factors constant",
      "Reposition brand messaging explicitly around expertise and trust, answering the Board's 'what does Nova stand for?' question consistently across channels",
    ],
  },
  {
    year: "Year 2",
    title: "Differentiation",
    focus: "Make trust and support visible",
    actions: [
      "Build visible post-purchase support through extended consultations, proactive follow-up, and advisory tiers for high-value customers",
      "Introduce loyalty benefits tied to service usage, reinforcing the Trust & Premium segment's stated priorities",
      "Re-run the brand perceptions study to check whether Nova has begun separating from Croma/Reliance Digital on the perceptual map",
    ],
  },
  {
    year: "Year 3",
    title: "Scale and defend",
    focus: "Extend the model while protecting margins",
    actions: [
      "Extend the trusted-advisor positioning to digital channels, since DigitalScore was a significant positive predictor of Annual Spend (B = ₹6,502 per point, p < .001)",
      "Evaluate a leaner, lower-cost service format for the Price-Sensitive segment, which is 24% of the base",
      "Protect margins without abandoning the Price-Sensitive segment entirely",
    ],
  },
]

export function Roadmap() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
      {PHASES.map((p, i) => (
        <Reveal key={p.year} delay={i * 90}>
          <div className="flex h-full flex-col bg-card p-7">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[13px] uppercase tracking-editorial text-accent">{p.year}</span>
              <span className="font-serif text-4xl leading-none text-border">0{i + 1}</span>
            </div>
            <h3 className="mt-5 font-serif text-3xl tracking-tight text-foreground">{p.title}</h3>
            <p className="mt-1 text-base text-muted-foreground">{p.focus}</p>
            <ul className="mt-6 flex flex-1 flex-col gap-4 border-t border-border pt-5">
              {p.actions.map((a) => (
                <li key={a} className="flex gap-3 text-base leading-relaxed text-foreground/90">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
