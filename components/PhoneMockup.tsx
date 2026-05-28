import { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export function PhoneFrame({ children, className }: Props) {
  return (
    <div
      className={`relative mx-auto aspect-[1/2.05] w-full max-w-[280px] rounded-[40px] border-[10px] border-ink-900 bg-ink-900 shadow-[0_30px_60px_-25px_rgba(2,10,24,0.45)] ${className ?? ""}`}
    >
      {/* notch */}
      <div className="absolute left-1/2 top-2 z-10 flex h-5 w-24 -translate-x-1/2 items-center justify-center gap-2 rounded-full bg-ink-900">
        <span className="h-1 w-1 rounded-full bg-white/40" />
        <span className="h-1.5 w-12 rounded-full bg-ink-950" />
      </div>
      <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-white">
        {children}
      </div>
    </div>
  );
}

export function DashboardPhone() {
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col bg-mist-50 px-4 pb-4 pt-7 text-[10px] text-ink-900">
        <p className="text-[9px] text-ink-900/50">March 2022</p>
        <p className="display mt-1 text-xl font-medium">
          $8,295.00 <span className="text-[10px] text-ink-900/55">USD</span>
        </p>
        <div className="mt-3">
          <div className="flex h-16 items-end gap-1.5">
            {[40, 60, 50, 90, 70, 55].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-sm ${i === 3 ? "bg-brand-600" : "bg-ink-900/15"}`}
              />
            ))}
          </div>
          <div className="mt-1 flex gap-1.5 text-[8px] text-ink-900/40">
            {["Jan","Feb","Mar","Apr","May","Jun"].map((m) => (
              <span key={m} className="flex-1 text-center">{m}</span>
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white p-2 shadow-sm">
            <p className="text-[8px] text-ink-900/40">Income</p>
            <p className="text-[10px] font-semibold">$453.00</p>
          </div>
          <div className="rounded-lg bg-white p-2 shadow-sm">
            <p className="text-[8px] text-ink-900/40">Spend</p>
            <p className="text-[10px] font-semibold">$453.00</p>
          </div>
        </div>
        <p className="mt-3 text-[10px] font-semibold">Recent activity</p>
        <div className="mt-1 flex gap-1 text-[8px]">
          {["This Day","This Week","This Month","6 Month"].map((t, i) => (
            <span key={t} className={`rounded-full px-2 py-0.5 ${i===1 ? "bg-ink-900 text-white" : "text-ink-900/55"}`}>{t}</span>
          ))}
        </div>
        <div className="mt-2 space-y-1.5">
          {[
            { name: "To Jin", note: "Work", amount: "-$59", neg: true },
            { name: "From Google", note: "Salary", amount: "+$859" },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between rounded-lg bg-white px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/15 text-brand-600 text-[8px]">●</span>
                <span>
                  <span className="block text-[9px]">{row.name} • {row.note}</span>
                  <span className="block text-[7px] text-ink-900/45">12 Jun 2022</span>
                </span>
              </div>
              <span className={`text-[9px] ${row.neg ? "text-rose-500" : "text-emerald-600"}`}>{row.amount}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex justify-between rounded-xl bg-white px-3 py-2 text-[8px] text-ink-900/55 shadow-sm">
          {[
            "Home","Card","Transaction","Profile"
          ].map((t, i) => (
            <span key={t} className={`flex flex-col items-center gap-0.5 ${i===0 ? "text-brand-600" : ""}`}>
              <span className="h-2.5 w-2.5 rounded-sm bg-current opacity-70" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

export function ProfilePhone() {
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col bg-mist-50 px-4 pb-4 pt-8 text-[10px] text-ink-900">
        <div className="flex flex-col items-center gap-1.5">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-brand-gradient">
            <span className="text-sm font-semibold text-white">TK</span>
          </div>
          <p className="text-xs font-semibold">Toni Kross</p>
        </div>
        <ul className="mt-5 space-y-1.5">
          {["Profile setting","Setting","Support","Sign out"].map((t) => (
            <li key={t} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-sm">
              <span>{t}</span>
              <span className="text-ink-900/40">›</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex justify-between rounded-xl bg-white px-3 py-2 text-[8px] text-ink-900/55 shadow-sm">
          {["Home","Card","Transaction","Profile"].map((t, i) => (
            <span key={t} className={`flex flex-col items-center gap-0.5 ${i===3 ? "text-brand-600" : ""}`}>
              <span className="h-2.5 w-2.5 rounded-sm bg-current opacity-70" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

export function DigitalBankingPhone() {
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col bg-mist-50 px-4 pb-4 pt-8 text-[10px] text-ink-900">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8px] text-ink-900/45">Welcome back</p>
            <p className="text-[11px] font-semibold">Toni Kross</p>
          </div>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-gradient text-[8px] font-semibold text-white">
            TK
          </span>
        </div>
        <div className="mt-3 rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 p-3 text-white">
          <p className="text-[8px] opacity-80">Total balance</p>
          <p className="display text-lg font-medium">$42,295.00</p>
          <div className="mt-2 flex gap-2 text-[8px]">
            <span>**** 4827</span>
            <span className="ml-auto opacity-80">VISA</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {["Send","Receive","Pay","More"].map((t) => (
            <span key={t} className="flex flex-col items-center gap-1 rounded-lg bg-white py-2 text-[8px] shadow-sm">
              <span className="h-3 w-3 rounded-full bg-brand-500/20" />
              {t}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[9px] font-semibold">Recent activity</p>
        <div className="mt-2 space-y-1.5">
          {["Spotify","Uber","Amazon"].map((n, i) => (
            <div key={n} className="flex items-center justify-between rounded-lg bg-white px-2 py-1.5 text-[9px]">
              <div className="flex items-center gap-1.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/15 text-brand-600 text-[8px]">●</span>
                <span>{n}</span>
              </div>
              <span className="text-rose-500">-${(9 + i * 4).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex justify-between rounded-xl bg-white px-3 py-2 text-[8px] text-ink-900/55 shadow-sm">
          {["Home","Card","Transaction","Profile"].map((t, i) => (
            <span key={t} className={`flex flex-col items-center gap-0.5 ${i===0 ? "text-brand-600" : ""}`}>
              <span className="h-2.5 w-2.5 rounded-sm bg-current opacity-70" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}
