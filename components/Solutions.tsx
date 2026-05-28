import { Button } from "./ui/Button";
import { DiamondMark } from "./ui/Logo";
import { Reveal } from "./ui/Reveal";

const SOLUTIONS = [
  {
    id: "01",
    title: "Core Banking CB7",
    body: "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk.",
  },
  {
    id: "02",
    title: "Digital Banking N7",
    body: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
  },
  {
    id: "03",
    title: "Open Banking",
    body: "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation.",
  },
  {
    id: "04",
    title: "Loan Origination System",
    body: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
  },
  {
    id: "05",
    title: "Loan Management System",
    body: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation.",
  },
  {
    id: "06",
    title: "Digital Transformation",
    body: "We help banks reimagine their customer journeys and rebuild the technology stack underneath — from cloud-native rails to data-driven decisioning.",
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="relative overflow-hidden bg-ink-950 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 arc-pattern" />
      <div className="container relative">
        <Reveal>
          <div className="grid items-start gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
            <h2 className="display text-3xl text-white sm:text-4xl md:text-5xl lg:text-[56px]">
              All of our solutions are
              <br className="hidden sm:block" />
              tailor-made to your needs
            </h2>
            <div className="md:pt-3">
              <Button variant="primary">Request Demo</Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.id} delay={i * 80}>
              <SolutionCard {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionCard({ id, title, body }: { id: string; title: string; body: string }) {
  return (
    <article className="group relative flex h-full flex-col gap-6 bg-ink-950 p-8 transition-colors duration-300 hover:bg-ink-900/60 md:p-10">
      <div className="flex items-start justify-between">
        <DiamondMark className="h-9 w-9" />
        <span className="text-[10px] uppercase tracking-[0.22em] text-white/35">
          {id}
        </span>
      </div>
      <h3 className="display text-2xl text-white">{title}</h3>
      <p className="max-w-sm text-sm leading-relaxed text-white/55">{body}</p>
      <a
        href="#"
        className="link-arrow mt-auto"
      >
        Learn more
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 7h10m0 0L8 3m4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </article>
  );
}
