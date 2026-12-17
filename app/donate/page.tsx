import { FileCheck, Scroll } from "lucide-react";
import { DonationFlow } from "@/components/DonationFlow";
import { PageHero } from "@/components/site/PageHero";
import { foundation } from "@/lib/config/foundation";

export const metadata = {
  title: "Donate",
  description: "Support our cause. Your donation helps provide education and essential services to those in need.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        title="Support our cause"
        lead="Your support helps a child study. Every contribution brings us closer to our mission of educating the community."
      />

      <DonationFlow />

      <section className="bg-paper py-16 lg:py-20">
        <div className="site-container grid gap-6 md:grid-cols-2">
          <div className="soft-card border border-line p-7 sm:p-9">
            <span className="icon-blob"><FileCheck className="h-6 w-6" aria-hidden="true" /></span>
            <h2 className="display-3 mt-5 text-ink">Tax benefits</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              The foundation lists registration under sections <span className="font-semibold text-ink">12A &amp; 80G</span>.
              Contact our team for current documentation, receipt requirements, and
              eligibility before claiming a deduction.
            </p>
          </div>

          <div className="soft-card border border-line p-7 sm:p-9">
            <span className="icon-blob"><Scroll className="h-6 w-6" aria-hidden="true" /></span>
            <h2 className="display-3 mt-5 text-ink">Religious dues</h2>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {[
                <>We have Ijaza to collect <span className="font-semibold text-ink">Sahme Imam</span></>,
                <>We accept <span className="font-semibold text-ink">Sahme Sadat</span> for Sadat students</>,
                <>We accept <span className="font-semibold text-ink">Sadqa</span> of Imame Zamana (atfs)</>,
              ].map((line, index) => (
                <li key={index} className="flex gap-2.5 leading-snug">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5">
              <a href={foundation.ijazaImage} target="_blank" rel="noopener noreferrer" className="link-line">
                See the Ijaza from Grand Ayatullah Sayyid Ali Husaini Sistani
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
