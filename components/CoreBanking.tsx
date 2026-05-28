import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

const FEATURES = [
  "Customer On-Boarding",
  "Managing Deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan Recovery",
  "Automatic calculations of interest, minimum balances, interest rates, number of withdrawals allowed, and so on.",
];

export function CoreBanking() {
  return (
    <section className="relative overflow-hidden bg-light-radial py-24 text-ink-900 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_top_right,rgba(31,124,255,0.08),transparent_55%)]" />
      <div className="container relative">
        <Reveal>
          <div className="grid items-end gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="display text-3xl sm:text-4xl md:text-5xl lg:text-[56px]">
                A complete cloud-based
                <br className="hidden sm:block" />
                core banking.
              </h2>
              <p className="mt-5 max-w-md text-sm text-ink-900/60">
                Reduce time-to-market with our cloud-based core banking services.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button variant="primary">Request Demo</Button>
                <a href="#" className="link-arrow !text-brand-600 hover:!text-brand-700">
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10m0 0L8 3m4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
            <DashboardCluster />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-20 grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <DashboardCluster mirror />
            <div>
              <h3 className="display max-w-md text-2xl sm:text-3xl md:text-[36px]">
                Run a more efficient, flexible, and digitally connected corebanking system
              </h3>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.22em] text-ink-900/60">
                What you will get:
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ink-900/85">
                    <span className="mt-1 grid h-4 w-4 flex-none place-items-center rounded-full bg-brand-600 text-white">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DashboardCluster({ mirror = false }: { mirror?: boolean }) {
  return (
    <div className={`relative aspect-[5/4] ${mirror ? "md:order-first" : ""}`}>
      {/* main chart card */}
      <div className="absolute inset-y-0 right-0 w-[78%] overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-card">
        <div className="flex items-center justify-between border-b border-ink-900/5 px-5 py-3">
          <div className="flex items-center gap-2 text-xs text-ink-900/70">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-600/15 text-brand-600 text-[10px] font-semibold">
              N7
            </span>
            AML Dashboard
          </div>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
        </div>
        <div className="grid h-[calc(100%-44px)] grid-cols-3 gap-3 p-5">
          <div className="col-span-2 flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-ink-900/50">
              Risk score
            </span>
            <p className="display text-3xl text-brand-600">450</p>
            <div className="flex h-24 items-end gap-1.5">
              {[40, 60, 35, 70, 55, 80, 65, 90, 50, 75, 60, 85].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-sm ${i % 3 === 0 ? "bg-brand-500" : "bg-ink-900/15"}`}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-ink-900/50">
              Activity
            </span>
            <div className="grid place-items-center">
              <Donut />
            </div>
          </div>
        </div>
      </div>

      {/* secondary table card */}
      <div className="absolute bottom-2 left-0 w-[58%] overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-card">
        <div className="border-b border-ink-900/5 px-5 py-3 text-xs text-ink-900/70">
          Transactions
        </div>
        <ul className="divide-y divide-ink-900/5 px-5">
          {["Wire Transfer", "Card Payment", "ACH Debit", "Salary Credit"].map((row, i) => (
            <li key={row} className="flex items-center justify-between py-2.5 text-[11px]">
              <span className="text-ink-900/70">{row}</span>
              <span className={i === 1 ? "text-rose-500" : "text-emerald-600"}>
                {i === 1 ? "-$" : "+$"}
                {(120 + i * 47).toString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Donut() {
  return (
    <svg viewBox="0 0 64 64" className="h-20 w-20">
      <circle cx="32" cy="32" r="24" stroke="#E9EEF6" strokeWidth="8" fill="none" />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="#1F7CFF"
        strokeWidth="8"
        fill="none"
        strokeDasharray={`${(2 * Math.PI * 24 * 0.62).toFixed(2)} 1000`}
        transform="rotate(-90 32 32)"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fontSize="11"
        fill="#0A1626"
        fontWeight="600"
      >
        62%
      </text>
    </svg>
  );
}
