import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Laptop, School } from "lucide-react";
import { ShapedPhoto } from "@/components/site/Arch";
import { DonateBand } from "@/components/site/DonateBand";
import { Sparks, Squiggle } from "@/components/site/Doodles";
import { PageHero } from "@/components/site/PageHero";
import { centers, edulight, registration } from "@/lib/config/foundation";
import { illustrations } from "@/lib/config/illustrations";

export const metadata = {
  title: "About Us",
  description: "Learn about Who is Fatima Foundation's mission, vision, and our dedicated team working to uplift the community.",
};

const mission = [
  { icon: BookOpen, text: "Provide affordable and accessible education to underprivileged children." },
  { icon: School, text: "Run schools and learning centers that blend modern education with community values." },
  { icon: Laptop, text: "Empower youth with practical skills like computer education." },
];

const founders = [
  {
    name: "Mr. Anwar Merchant",
    role: "Chairman & Founder",
    photo: "/images/team/anwar-merchant.png",
    details: [
      { heading: "Education", lines: ["B.Com, Mumbai University"] },
      {
        heading: "Social involvement",
        lines: [
          "Trustee, Twelve Lamp Charitable Trust",
          "Trustee, Saqqaye Sakina Trust",
          "Coordinator, construction of Haidery & Baqariya Jama Masjid",
        ],
      },
      { heading: "Contributions", lines: ["Active in community welfare for 10+ years: paying school fees, ration distribution, and medical assistance."] },
      { heading: "Business", lines: ["Proprietor: Central Impax, Covera Agro", "Partner: Fortune Reclaim"] },
    ],
  },
  {
    name: "Mr. Abrar Husain Syed",
    role: "Founder",
    photo: "/images/team/abrar.jpg",
    details: [
      { heading: "Education", lines: ["B.A. (Hons), Mumbai University", "Diploma Sanitary Instructor & L.S.G.D."] },
      {
        heading: "Key roles",
        lines: [
          "General Secretary, Mumbai Suburban Social Welfare Committee",
          "Founder & CEO, Prof Sompson's Teacher Training Institute",
          "Founder, Who is Fatima Foundation",
        ],
      },
      {
        heading: "Visionary projects",
        lines: [
          "Founder of the \"Super-20\" mission at Baqariya & Haidery Jama Masjid.",
          "Aiming to establish Hazrat Fatima Women's University.",
        ],
      },
      { heading: "Business", lines: ["MD, Yawar Property Developers", "Director, Next Unified Infotech"] },
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Uplifting our community"
        lead={
          <>
            Who is Fatima Foundation runs Sakina Education &amp; Research Centers in{" "}
            {centers[0].place} ({centers[0].host}), {centers[1].place} ({centers[1].host}) and
            Jogipura, UP (Dargah-e-Alia). We also run {edulight.name} in Jogipura.
          </>
        }
        aside={
          <figure className="relative mx-auto w-full max-w-[28rem]">
            <ShapedPhoto shape="blob-2" src={illustrations.haidery.src} alt={illustrations.haidery.alt} preload sizes="(max-width: 1023px) 92vw, 448px" className="relative aspect-[5/4]" />
            <Sparks className="-left-3 -top-4 w-12 -rotate-12 text-flame sm:-left-6 sm:w-14" />
            <Squiggle className="-bottom-2 right-6 w-16 text-crimson sm:w-20" />
            <figcaption className="mt-4 text-center text-sm text-ink-soft">AI-generated illustration</figcaption>
          </figure>
        }
      >
        <p className="max-w-[38rem] text-lg leading-relaxed text-ink-soft">
          Our dream is to establish education centers in every Shia Jama Masjid in Mumbai,
          ensuring quality education is accessible to all.
        </p>
      </PageHero>

      <section aria-labelledby="vision-heading" className="bg-paper py-16 lg:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Our vision</p>
            <h2 id="vision-heading" className="display-2 mt-4 text-ink">
              An education center at <span className="mark">every Shia Jama Masjid</span> in Mumbai
            </h2>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              To establish Sakina Education &amp; Research Centers (SERCs) at every Shia Jama Masjid
              in Mumbai and provide quality education that builds skills, confidence, and
              opportunities for the next generation.
            </p>
          </div>
          <div>
            <h2 className="eyebrow">Our mission</h2>
            <ul className="mt-5 space-y-4">
              {mission.map((item) => (
                <li key={item.text} className="soft-card flex items-center gap-5 border border-line p-5 sm:p-6">
                  <span className="icon-blob shrink-0"><item.icon className="h-6 w-6" aria-hidden="true" /></span>
                  <p className="text-lg leading-snug text-ink">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="bg-blush py-16 lg:py-24">
        <div className="site-container">
          <p className="eyebrow">Dedicated people</p>
          <h2 id="team-heading" className="display-2 mt-4 text-ink">Meet our team</h2>

          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {founders.map((person) => (
              <li key={person.name} className="soft-card p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-5">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    width={144}
                    height={144}
                    sizes="144px"
                    className="h-28 w-28 shrink-0 object-cover object-top sm:h-36 sm:w-36"
                    style={{ borderRadius: "58% 42% 55% 45% / 48% 56% 44% 52%" }}
                  />
                  <div>
                    <h3 className="display-3 text-ink">{person.name}</h3>
                    <p className="mt-1 font-semibold text-crimson">{person.role}</p>
                  </div>
                </div>
                <dl className="mt-7 space-y-5">
                  {person.details.map((detail) => (
                    <div key={detail.heading} className="border-t border-line pt-4">
                      <dt className="text-sm font-semibold text-ink">{detail.heading}</dt>
                      {detail.lines.map((line) => (
                        <dd key={line} className="mt-1 leading-snug text-ink-soft">{line}</dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="work-heading" className="bg-paper py-16 lg:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="eyebrow">Our work so far</p>
            <h2 id="work-heading" className="display-2 mt-4 text-ink">Center by center</h2>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {centers.map((center) => (
                <div key={center.key} className="soft-card flex flex-col-reverse justify-end border border-line p-6">
                  <dt className="mt-2 leading-snug text-ink-soft">{center.label}, {center.host}, {center.place.split(",")[0]}</dt>
                  <dd className="font-display text-5xl leading-none text-crimson">{center.value}</dd>
                </div>
              ))}
              <div className="soft-card flex flex-col-reverse justify-end border border-line p-6">
                <dt className="mt-2 leading-snug text-ink-soft">children enrolled, {edulight.name}</dt>
                <dd className="font-display text-5xl leading-none text-crimson">{edulight.enrolled}</dd>
              </div>
            </dl>
            <p className="mt-7">
              <Link href="/projects" className="link-line inline-flex items-center gap-2">See all our projects<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </p>
          </div>

          <div>
            <p className="eyebrow">Registration</p>
            <h2 className="display-3 mt-4 text-ink">A registered society</h2>
            <dl className="mt-6 rounded-3xl border border-line p-7">
              {registration.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-b border-line py-3 first:pt-0 last:border-0 last:pb-0">
                  <dt className="shrink-0 text-sm text-ink-soft">{term}</dt>
                  <dd className="text-right text-sm font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <DonateBand secondary={{ href: "/volunteer", label: "Volunteer with us" }} />
    </>
  );
}
