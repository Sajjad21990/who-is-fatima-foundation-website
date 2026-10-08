import { DonationFlow } from "@/components/DonationFlow";
import { Heart, FileCheck, Scroll } from "lucide-react";

export const metadata = {
  title: "Donate",
  description: "Support our cause. Your donation helps provide education and essential services to those in need.",
};

export default function DonatePage() {

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-brand-navy text-white text-center">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <Heart className="w-16 h-16 text-brand-red mx-auto mb-6 fill-brand-red" />
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Support Our Cause</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Your support helps a child study. Every contribution brings us closer to our mission of educating the community.
          </p>
        </div>
      </section>

      <DonationFlow />
      <section className="pb-12 bg-brand-cream">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          {/* Additional Info */}
          <div className="mt-12 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center">
                    <FileCheck className="w-5 h-5 text-brand-red" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">Tax Benefits</h3>
                </div>
                <p className="text-brand-blue leading-relaxed">
                  The foundation lists registration under sections <span className="font-semibold text-brand-navy">12A & 80G</span>. Contact our team for current documentation, receipt requirements, and eligibility before claiming a deduction.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-navy/10 rounded-lg flex items-center justify-center">
                    <Scroll className="w-5 h-5 text-brand-navy" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">Religious Dues</h3>
                </div>
                <ul className="space-y-2 text-brand-blue">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                    <span>We have <a href="/images/common/ijaza.jpg" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy hover:text-brand-red underline decoration-dotted underline-offset-4">Ejaza</a> to collect Sahme Imam</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                    <span>We accept <span className="font-semibold text-brand-navy">Sahme Sadat</span> for Sadat students</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                    <span>We accept <span className="font-semibold text-brand-navy">Sadqa</span> of Imame Zamana (atfs)</span>
                  </li>
                </ul>
                <div className="pt-2">
                  <a
                    href="/images/common/ijaza.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-brand-red font-medium hover:underline gap-1"
                  >
                    Check Ijaza from Grand Ayatullah Sayyid Ali Husaini Sistani
                    <Scroll className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
