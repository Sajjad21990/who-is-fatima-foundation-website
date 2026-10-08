import { MapPin, Phone, Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with Who is Fatima Foundation. We are here to answer your queries and welcome your support.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-20 bg-brand-navy text-white text-center">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            We would love to hear from you. Reach out to us for any queries, support, or feedback.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-brand-navy mb-6">Get in Touch</h2>
                <p className="text-brand-blue mb-8">
                  Have questions about our programs or want to get involved? We are here to help.
                </p>
                <a href="#contact-form" className="inline-flex min-h-11 items-center text-brand-navy underline underline-offset-4">Send a message</a>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-brand-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-3">Our Centers</h3>
                    <div className="flex flex-col gap-4 text-brand-blue text-sm">
                      <div>
                        <p className="font-medium text-brand-navy mb-0.5">Baqariya Shia Jama Masjid</p>
                        <p>Malwani, Mumbai</p><a href="https://www.google.com/maps/search/?api=1&query=Baqariya+Shia+Jama+Masjid+Malwani+Mumbai" target="_blank" rel="noopener noreferrer" className="inline-block mt-1 text-brand-navy underline underline-offset-4">Find on Google Maps</a>
                      </div>
                      <div>
                        <p className="font-medium text-brand-navy mb-0.5">Haidery Shia Jama Masjid</p>
                        <p>Mira Road</p><a href="https://www.google.com/maps/search/?api=1&query=Haidery+Shia+Jama+Masjid+Mira+Road" target="_blank" rel="noopener noreferrer" className="inline-block mt-1 text-brand-navy underline underline-offset-4">Find on Google Maps</a>
                      </div>
                      <div>
                        <p className="font-medium text-brand-navy mb-0.5">Dargah E Najaf E Hind</p>
                        <p>Jogipura, Bijnore UP</p><a href="https://www.google.com/maps/search/?api=1&query=Dargah+E+Najaf+E+Hind+Jogipura+Bijnore" target="_blank" rel="noopener noreferrer" className="inline-block mt-1 text-brand-navy underline underline-offset-4">Find on Google Maps</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-brand-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">Phone / WhatsApp</h3>
                    <a href="tel:+919920111072" className="block text-brand-blue underline underline-offset-4">+91 99201 11072</a>
                    <a href="https://wa.me/919920111072" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-brand-navy underline underline-offset-4">Open WhatsApp</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-brand-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">Email Us</h3>
                    <a href="mailto:admin@whoisfatima.org" className="text-brand-blue underline underline-offset-4 break-all">admin@whoisfatima.org</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div id="contact-form" className="scroll-mt-28"><ContactForm /></div>
          </div>
        </div>
      </section>
    </div>
  );
}
