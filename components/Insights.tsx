import { Button } from "./ui/Button";
import { DiamondMark } from "./ui/Logo";
import { Reveal } from "./ui/Reveal";

const ARTICLES = [
  {
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    big: true,
  },
  {
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
  },
  {
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
  },
];

export function Insights() {
  return (
    <section id="insights" className="relative bg-ink-950 py-24 md:py-28">
      <div className="container">
        <Reveal>
          <div className="grid items-start gap-12 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="display text-3xl text-white sm:text-4xl md:text-[44px]">
                Get yourself up-to-speed on all the things happening in fintech
              </h2>
              <div className="mt-7">
                <Button variant="outline">Insights</Button>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <ArticleCard {...ARTICLES[0]} />
              <div className="grid gap-5">
                <ArticleCard {...ARTICLES[1]} />
                <ArticleCard {...ARTICLES[2]} />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <a href="#" className="link-arrow">
                  Read all insights
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10m0 0L8 3m4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ArticleCard({
  title,
  author,
  date,
  big,
}: {
  title: string;
  author: string;
  date: string;
  big?: boolean;
}) {
  return (
    <article className="group flex flex-col gap-3 rounded-xl border border-white/8 bg-gradient-to-br from-white/[0.04] to-transparent p-5 transition-colors hover:border-white/20">
      {big && (
        <div className="mb-1 grid aspect-[1.4/1] place-items-center rounded-lg bg-ink-900/80">
          <div className="grid grid-cols-2 gap-3">
            <DiamondMark className="h-10 w-10" />
            <DiamondMark className="h-10 w-10" />
            <DiamondMark className="h-10 w-10" />
            <DiamondMark className="h-10 w-10" />
          </div>
        </div>
      )}
      <p className="text-[10px] uppercase tracking-[0.24em] text-brand-400">Getting Started</p>
      <h3 className={`display text-white ${big ? "text-xl md:text-2xl" : "text-base md:text-lg"}`}>
        {title}
      </h3>
      <p className="text-[11px] text-white/55">
        {author} <span className="mx-2 opacity-50">•</span> {date}
      </p>
      <button className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-md border border-white/12 text-[10px] uppercase tracking-[0.22em] text-white/70 transition-all hover:border-white/40 hover:text-white">
        Read more
      </button>
    </article>
  );
}
