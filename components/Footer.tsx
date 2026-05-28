import Link from "next/link";

const OFFICES = [
  {
    city: "London",
    lines: [
      "Linktia Infosystems Ltd – CB7,",
      "26 Main Road Sundridge, TN14 6EP,",
      "England, United Kingdom.",
    ],
  },
  {
    city: "Dubai",
    lines: [
      "Linktia Infosystems Ltd – CB7,",
      "Jumeirah Business Center 5",
      "Cluster W, Jumeirah Lakes Towers,",
      "Dubai, United Arab Emirates.",
    ],
  },
  {
    city: "Pune",
    lines: [
      "Linktia Infosystems Ltd – CB7,",
      "Nirmal, Anand Nagar,",
      "Suncity Road, Pune,",
      "Maharashtra, 411041, India.",
    ],
  },
];

const SOLUTIONS = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination System",
  "Loan Management System",
  "Digital Transformation",
];

const COMPANY = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center",
];

const SOCIAL = ["LinkedIn", "X"];

export function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden border-t border-white/5 bg-ink-950 pt-16 pb-10 md:pt-20">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr_1fr_1fr] md:gap-10">
          <div>
            <h2
              className="display font-medium leading-none"
              style={{
                fontSize: "clamp(80px, 14vw, 200px)",
                backgroundImage:
                  "linear-gradient(135deg, #4DB6FF 0%, #1F7CFF 50%, #0B53D8 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              N7
            </h2>
          </div>

          <FooterCol items={OFFICES.slice(0, 1).map(toBlock)} type="address" />
          <FooterCol items={OFFICES.slice(1, 2).map(toBlock)} type="address" />
          <FooterCol items={OFFICES.slice(2, 3).map(toBlock)} type="address" />
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/5 pt-12 md:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div />
          <ColumnLinks heading="Solutions" items={SOLUTIONS} />
          <ColumnLinks heading="N7 Banking" items={COMPANY} />
          <ColumnLinks heading="Our Socials" items={SOCIAL} />
        </div>

        <p className="mt-16 text-xs text-white/40">
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
        </p>
      </div>
    </footer>
  );
}

type AddrBlock = { city: string; lines: string[] };
function toBlock(o: (typeof OFFICES)[number]): AddrBlock {
  return o;
}

function FooterCol({ items }: { items: AddrBlock[]; type?: "address" }) {
  return (
    <div className="space-y-6">
      {items.map((it) => (
        <div key={it.city} className="text-sm text-white/65">
          <p className="text-white font-medium">{it.city}</p>
          <p className="mt-3 leading-relaxed">
            {it.lines.map((l, i) => (
              <span key={i} className="block">{l}</span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}

function ColumnLinks({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <p className="text-white font-medium">{heading}</p>
      <ul className="mt-5 space-y-3 text-sm text-white/65">
        {items.map((i) => (
          <li key={i}>
            <Link
              href="#"
              className="group inline-flex items-center justify-between gap-3 transition-colors hover:text-white"
            >
              {i}
              <span className="transition-transform group-hover:translate-x-1 text-brand-400">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
