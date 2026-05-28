import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { Solutions } from "@/components/Solutions";
import { CoreBanking } from "@/components/CoreBanking";
import { PaperlessCta } from "@/components/PaperlessCta";
import { Marquee } from "@/components/Marquee";
import { DigitalBanking } from "@/components/DigitalBanking";
import { Insights } from "@/components/Insights";
import { CaseStudies } from "@/components/CaseStudies";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Solutions />
      <CoreBanking />
      <PaperlessCta />
      <Marquee />
      <DigitalBanking />
      <PaperlessCta withNote={false} />
      <Insights />
      <CaseStudies />
      <PaperlessCta />
      <Footer />
    </main>
  );
}
