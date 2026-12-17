import { Mail, MapPin, Phone, Share2 } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { SocialLinks } from "@/components/site/SocialLinks";
import { centers, foundation } from "@/lib/config/foundation";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with Who is Fatima Foundation. We are here to answer your queries and welcome your support.",
};

const linkClass = "font-semibold text-ink underline underline-offset-4 hover:text-crimson";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        lead="We would love to hear from you. Reach out to us for any queries, support, or feedback."
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display-2 text-ink">Get in touch</h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              Have questions about our programs or want to get involved? We are here to help.
            </p>

            <dl className="mt-9 space-y-8">
              <div className="flex items-start gap-4">
                <span className="icon-blob shrink-0"><Phone className="h-6 w-6" aria-hidden="true" /></span>
                <div>
                  <dt className="font-semibold text-ink">Phone / WhatsApp</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                    <a href={foundation.phone.href} className={linkClass}>{foundation.phone.display}</a>
                    <a href={foundation.phone.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>Open WhatsApp</a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="icon-blob shrink-0"><Mail className="h-6 w-6" aria-hidden="true" /></span>
                <div>
                  <dt className="font-semibold text-ink">Email us</dt>
                  <dd className="mt-1"><a href={`mailto:${foundation.email}`} className={`${linkClass} break-all`}>{foundation.email}</a></dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="icon-blob shrink-0"><MapPin className="h-6 w-6" aria-hidden="true" /></span>
                <div>
                  <dt className="font-semibold text-ink">Our centers</dt>
                  <dd className="mt-3">
                    <ul className="space-y-4">
                      {centers.map((center) => (
                        <li key={center.key}>
                          <p className="font-semibold text-ink">{center.host}</p>
                          <p className="text-ink-soft">{center.place}</p>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${center.mapQuery}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-block text-sm text-crimson underline underline-offset-4"
                          >
                            Find {center.host} on Google Maps
                          </a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="icon-blob shrink-0"><Share2 className="h-6 w-6" aria-hidden="true" /></span>
                <div>
                  <dt className="font-semibold text-ink">Follow us</dt>
                  <dd className="mt-3"><SocialLinks /></dd>
                </div>
              </div>
            </dl>
          </div>

          <div id="contact-form" className="scroll-mt-28"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
