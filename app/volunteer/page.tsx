import { CheckCircle2 } from "lucide-react";
import { VolunteerForm } from "@/components/VolunteerForm";
import { PageHero } from "@/components/site/PageHero";
import { foundation } from "@/lib/config/foundation";

export const metadata = {
  title: "Volunteer",
  description: "Join us as a volunteer to make a difference in the community through education.",
};

const ways = [
  "Teach computer classes or support school education",
  "Conduct workshops (English, career guidance)",
  "Help in event organization",
  "Support fundraising campaigns",
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        title="Volunteer with us"
        lead="Join our mission to uplift the community through education. Your time and skills can transform lives."
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="site-container grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display-2 text-ink">Why volunteer?</h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              Volunteers play a key role in helping us reach more children. Share your skills
              in teaching, management, or fundraising and be part of a growing movement.
            </p>
            <ul className="mt-7 space-y-4">
              {ways.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg text-ink">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-crimson" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 rounded-3xl bg-blush p-7">
              <h3 className="display-3 text-ink">Where and how to help</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Our centers are in Malwani, Mira Road, and Jogipura. Tell us your skills and
                preferred location in your application. Our team can discuss availability
                and a suitable role with you.
              </p>
              <p className="mt-3 leading-relaxed text-ink-soft">
                For questions before applying,{" "}
                <a href={foundation.phone.href} className="font-semibold text-ink underline underline-offset-4">call {foundation.phone.display}</a>{" "}
                or{" "}
                <a href={`mailto:${foundation.email}`} className="break-all font-semibold text-ink underline underline-offset-4">email our team</a>.
              </p>
            </div>
          </div>

          <VolunteerForm />
        </div>
      </section>
    </>
  );
}
