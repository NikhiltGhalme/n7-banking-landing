import { Reveal } from "./ui/Reveal";
import { DigitalBankingPhone, DashboardPhone, ProfilePhone } from "./PhoneMockup";

type Bullet = string;
type Block = {
  eyebrow?: string;
  title: string;
  body: string;
  bullets: Bullet[];
  phone: "digital" | "dashboard" | "profile";
  reverse?: boolean;
};

const BLOCKS: Block[] = [
  {
    eyebrow: "",
    title: "Digital banking out-of-the-box",
    body: "N7 helps your financial institution improve the client experience, automate and optimize procedures.",
    bullets: [
      "Fully compliant with regulatory requirement",
      "Pre-integrated Security System",
      "Fully Compliant With Regulatory Requirement",
      "Digitally Connected Core",
    ],
    phone: "digital",
  },
  {
    title: "No legacy IT systems",
    body: "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.",
    bullets: [
      "Adaptive & Intelligent API monetization",
      "Ambient User Experience",
      "Cloud-native With lower TCO",
    ],
    phone: "dashboard",
    reverse: true,
  },
  {
    title: "No traditional branches",
    body: "Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimizing operational costs for a seamless branchless experience.",
    bullets: [
      "Branchless & Paperless Banking",
      "Digital Transformation Capability",
      "Optimized, Adaptable and Scalable",
    ],
    phone: "profile",
  },
];

export function DigitalBanking() {
  return (
    <section className="relative overflow-hidden bg-light-radial py-24 text-ink-900 md:py-32">
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_10%_50%,rgba(91,182,255,0.12),transparent_55%)]" />
      <div className="container relative space-y-24 md:space-y-28">
        {BLOCKS.map((b, idx) => (
          <Reveal key={b.title}>
            <BlockRow {...b} index={idx} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BlockRow({ title, body, bullets, phone, reverse }: Block & { index: number }) {
  const Phone =
    phone === "dashboard" ? DashboardPhone : phone === "profile" ? ProfilePhone : DigitalBankingPhone;
  return (
    <div
      className={`grid items-center gap-12 md:gap-16 ${
        reverse ? "md:grid-cols-[1fr_1.1fr]" : "md:grid-cols-[1.1fr_1fr]"
      }`}
    >
      <div className={reverse ? "md:order-2" : ""}>
        <h3 className="display max-w-md text-2xl sm:text-3xl md:text-[40px]">{title}</h3>
        <p className="mt-5 max-w-md text-sm text-ink-900/65">{body}</p>
        <ul className="mt-7 space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-sm text-ink-900/90">
              <span className="mt-1 grid h-4 w-4 flex-none place-items-center rounded-full bg-brand-600 text-white">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className={reverse ? "md:order-1" : ""}>
        <div className="relative mx-auto w-full max-w-[320px]">
          <div className="absolute inset-x-6 -bottom-4 h-12 rounded-full bg-brand-500/15 blur-2xl" />
          <Phone />
        </div>
      </div>
    </div>
  );
}
