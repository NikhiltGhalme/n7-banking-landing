import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

export function PaperlessCta({ withNote = true }: { withNote?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] select-none items-center justify-center overflow-hidden md:flex"
      >
        <span className="display absolute -top-10 right-[-30px] text-[260px] font-medium text-white/[0.04] leading-none">
          N7
        </span>
      </div>
      <div className="container relative">
        <Reveal>
          <div className="grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
            <div className="max-w-xl">
              <h2 className="display text-3xl text-white sm:text-4xl md:text-5xl lg:text-[52px]">
                Take the full advantage of
                <br />
                going paper-less now.
              </h2>
              {withNote && (
                <p className="mt-5 max-w-md text-xs leading-relaxed text-white/55">
                  CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations.
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <Button variant="outline">Contact Us</Button>
              <Button variant="primary">Request Demo</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
