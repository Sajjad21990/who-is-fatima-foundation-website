import Link from "next/link";
import { ArrowRight, BookOpen, Gift, GraduationCap, MapPin, Users } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { ShapedPhoto } from "@/components/site/Arch";
import { DonateBand } from "@/components/site/DonateBand";
import { HeartDoodle, Sparks, Squiggle } from "@/components/site/Doodles";
import { PageHero } from "@/components/site/PageHero";
import { SeatGrid } from "@/components/site/SeatGrid";
import { centers, edulight, futurePlans, sewing, super20Support } from "@/lib/config/foundation";
import { impact, super20Remaining } from "@/lib/config/impact";

export const metadata = {
  title: "Our Projects",
  description: "Explore our initiatives including the SUPER 20 programme, Sakina Education & Research Center, and Edulight Global Academy.",
};

const super20Icons = { fees: GraduationCap, coaching: BookOpen, mentorship: Users, hampers: Gift };

function Chips({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="rounded-full bg-rose/70 px-3 py-1 text-sm font-medium text-oxblood">{item}</li>
      ))}
    </ul>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Our work and projects"
        lead="Empowering the community through accessible education and skill development centers."
      >
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {[["#super20", "SUPER 20"], ["#centers", "Education centers"], ["#edulight", "Edulight"], ["#sewing", "Sewing classes"], ["#plans", "Future plans"]].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-ink/20 bg-paper px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-crimson hover:text-crimson">{label}</a>
          ))}
        </nav>
      </PageHero>

      {/* SUPER 20 */}
      <section id="super20" aria-labelledby="super20-heading" className="scroll-mt-24 bg-paper py-16 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Flagship programme</p>
            <h2 id="super20-heading" className="display-1 mt-4 text-ink">SUPER <span className="mark">20</span></h2>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              SUPER 20 is our programme for bright girls from the community. We support them
              in their studies so they can achieve their dreams.
            </p>
            <h3 className="mt-8 font-semibold text-ink">What we provide</h3>
            <ul className="mt-4 grid max-w-[36rem] gap-x-6 gap-y-4 sm:grid-cols-2">
              {super20Support.map((item) => {
                const Icon = super20Icons[item.key];
                return (
                  <li key={item.key} className="flex items-start gap-3">
                    <span className="icon-blob !h-10 !w-10 shrink-0"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <p className="text-sm leading-snug text-ink-soft"><span className="block font-semibold text-ink">{item.title}</span>{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative rounded-[2rem] bg-rose/60 p-8 sm:p-10">
            <HeartDoodle className="-right-2 -top-5 w-10 rotate-12 text-flame sm:w-12" />
            <p className="text-ink-soft" aria-hidden="true">
              <span className="font-display text-6xl text-crimson sm:text-7xl">{impact.super20Enrolled}</span>
              <span className="ml-3 text-lg">of {impact.super20Capacity} girls enrolled</span>
            </p>
            <div className="mt-6"><SeatGrid /></div>
            <p className="mt-5 text-ink-soft">{super20Remaining} seats are still open.</p>
          </div>
        </div>
      </section>

      {/* The three centers */}
      <section id="centers" aria-labelledby="centers-heading" className="scroll-mt-24 bg-blush py-16 lg:py-24">
        <div className="site-container">
          <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="eyebrow">Sakina Education &amp; Research Centers</p>
              <h2 id="centers-heading" className="display-2 mt-4 text-ink">Computer education, <span className="mark">inside the masjid</span></h2>
            </div>
            <p className="max-w-[32rem] text-lg leading-relaxed text-ink-soft">
              Our SERCs provide modern education and skill development within the Shia
              community. They are located inside Shia Jama Masjids, making education
              accessible and safe.
            </p>
          </div>

          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {centers.map((center) => (
              <li key={center.key} className="soft-card flex flex-col overflow-hidden">
                <ShapedPhoto shape="arch" src={center.image.src} alt={center.image.alt} sizes="(max-width: 1023px) 92vw, 400px" className="relative mx-auto mt-6 aspect-[16/10] w-[calc(100%-3rem)]" />
                <div className="flex grow flex-col p-6 pt-5">
                  <h3 className="display-3 text-ink">{center.place}</h3>
                  <p className="mt-1 flex items-start gap-1.5 text-sm text-ink-soft"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{center.host}</p>
                  <p className="mt-4 leading-relaxed text-ink-soft">{center.description}</p>
                  <div className="mt-4"><Chips items={center.courses} label={`Courses at ${center.place}`} /></div>
                  <p className="mt-auto pt-5 text-ink-soft"><span className="font-display text-4xl text-crimson">{center.value}</span> {center.label}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">Project images are AI-generated illustrations of our programmes.</p>
        </div>
      </section>

      {/* Edulight */}
      <section id="edulight" aria-labelledby="edulight-heading" className="scroll-mt-24 bg-paper py-16 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <figure className="relative mx-auto w-full max-w-[32rem]">
            <ShapedPhoto shape="blob-2" src={edulight.image.src} alt={edulight.image.alt} sizes="(max-width: 1023px) 92vw, 512px" className="relative aspect-[5/4]" />
            <Sparks className="-left-3 -top-4 w-12 -rotate-12 text-flame sm:-left-6 sm:w-14" />
            <Squiggle className="-bottom-2 right-6 w-16 text-crimson sm:w-20" />
          </figure>
          <div>
            <p className="eyebrow">Formal education</p>
            <h2 id="edulight-heading" className="display-2 mt-4 text-ink">{edulight.name}</h2>
            <p className="mt-2 flex items-start gap-1.5 text-ink-soft"><MapPin className="mt-1 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{edulight.location}</p>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              Giving children in rural areas access to structured education. Affiliated with
              Delhi Board, focusing on quality teaching and community values.
            </p>
            <div className="mt-5"><Chips items={[...edulight.levels, "Recognized Curriculum", "Community Values"]} label="About the school" /></div>
            <p className="mt-6 text-ink-soft"><span className="font-display text-4xl text-crimson">{edulight.enrolled}</span> students enrolled</p>
            <p className="mt-7"><Link href={edulight.href} className="btn-primary">See the building progress<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
          </div>
        </div>
      </section>

      {/* Sewing */}
      <section id="sewing" aria-labelledby="sewing-heading" className="scroll-mt-24 bg-blush py-16 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Vocational training</p>
            <h2 id="sewing-heading" className="display-2 mt-4 text-ink">{sewing.name}</h2>
            <p className="mt-2 flex items-start gap-1.5 text-ink-soft"><MapPin className="mt-1 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{sewing.location}</p>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              Empowering women with vocational skills to achieve financial independence.
            </p>
            <div className="mt-5"><Chips items={sewing.features} label="What the classes include" /></div>
            <p className="mt-6 text-ink-soft"><span className="font-display text-4xl text-crimson">{sewing.trained}+</span> women trained</p>
          </div>
          <figure className="relative mx-auto w-full max-w-[28rem]">
            <ShapedPhoto shape="blob-1" src={sewing.image.src} alt={sewing.image.alt} sizes="(max-width: 1023px) 92vw, 448px" className="relative aspect-[5/4]" />
          </figure>
        </div>
      </section>

      {/* Future plans */}
      <section id="plans" aria-labelledby="plans-heading" className="scroll-mt-24 bg-paper py-16 lg:py-24">
        <div className="site-container">
          <p className="eyebrow">Our vision</p>
          <h2 id="plans-heading" className="display-2 mt-4 text-ink">Future plans</h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {futurePlans.map((plan) => (
              <li key={plan.title} className="soft-card overflow-hidden border border-line">
                <div className="relative aspect-[16/10]">
                  <ImageWithFallback src={plan.image.src} alt={plan.image.alt} fill sizes="(max-width: 1023px) 92vw, 400px" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="display-3 text-ink">{plan.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{plan.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">Illustrative images show our aspirations for education in India.</p>
        </div>
      </section>

      <DonateBand secondary={{ href: "/volunteer", label: "Volunteer with us" }} />
    </>
  );
}
