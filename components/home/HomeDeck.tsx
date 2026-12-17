import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BookOpen, CalendarDays, Gift, GraduationCap, HandHeart, Images, Laptop, Mail,
  MapPin, Phone, School, Sparkles, Users,
} from "lucide-react";
import { DeckNav } from "@/components/home/DeckNav";
import { ShapedPhoto } from "@/components/site/Arch";
import { SeatGrid } from "@/components/site/SeatGrid";
import { DomeDoodle, HeartDoodle, Sparks, Squiggle } from "@/components/site/Doodles";
import { illustrations } from "@/lib/config/illustrations";
import { centers, edulight, foundation, futurePlans, givingOptions, registration, rupees, sewing, super20Support } from "@/lib/config/foundation";
import { impact, super20Remaining } from "@/lib/config/impact";

const courses = ["Computer Basics", "MS Office", "Typing", "Web Development", "Digital Literacy", "Career Counseling"];
const super20Icons = { fees: GraduationCap, coaching: BookOpen, mentorship: Users, hampers: Gift };


/** Stagger position for a slide's entrance (see `.deck .slide [data-in]`). */
const step = (i: number) => ({ "--i": i }) as React.CSSProperties;
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

// Order here is the order of the dots. Ids are the slide anchors.
const slides = [
  { id: "home", label: "Who we are" },
  { id: "about", label: "About us" },
  { id: "mission", label: "Mission and vision" },
  { id: "centers", label: "Education centers" },
  { id: "school", label: "Edulight school" },
  { id: "super20", label: "SUPER 20 programme" },
  { id: "next", label: "Women and what's next" },
  { id: "people", label: "The people" },
  { id: "give", label: "Give" },
  { id: "take-part", label: "Take part" },
  { id: "contact", label: "Contact" },
];

const headlineStats = [
  { value: `${impact.studentsEducated}+`, label: "students educated" },
  { value: `${impact.sewingStudents}+`, label: "women trained" },
  { value: "3", label: "SERC centers" },
  { value: "1", label: "school" },
];

const mission = [
  { icon: BookOpen, text: "Provide affordable and accessible education to underprivileged children." },
  { icon: School, text: "Run schools and learning centers that blend modern education with community values." },
  { icon: Laptop, text: "Empower youth with practical skills like computer education." },
];

const people = [
  {
    name: "Mr. Anwar Merchant",
    role: "Chairman & Founder",
    photo: "/images/team/anwar-merchant.png",
    facts: [
      "Active in community welfare for 10+ years: paying school fees, ration distribution, and medical assistance.",
      "Trustee of Twelve Lamp Charitable Trust and Saqqaye Sakina Trust.",
      "Coordinated the construction of Haidery & Baqariya Jama Masjid.",
    ],
  },
  {
    name: "Mr. Abrar Husain Syed",
    role: "Founder",
    photo: "/images/team/abrar.jpg",
    facts: [
      "Founder of the SUPER 20 mission at Baqariya & Haidery Jama Masjid.",
      "Founder & CEO of Prof Sompson's Teacher Training Institute.",
      "General Secretary of Mumbai Suburban Social Welfare Committee.",
    ],
  },
];

function Super20Icon({ name }: { name: keyof typeof super20Icons }) {
  const Icon = super20Icons[name];
  return <Icon className="h-5 w-5" aria-hidden="true" />;
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="link-line inline-flex items-center gap-2">
      {children}<ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

/** The home page: eleven full-screen slides that together say who the foundation is and what it does. */
export function HomeDeck() {
  return (
    <div className="deck">
      <DeckNav slides={slides} />
      {/* Without JavaScript nothing adds `on`, so show every slide's content outright. */}
      <noscript><style>{`.deck .slide [data-in]{opacity:1;transform:none}`}</style></noscript>

      {/* 1. Who we are */}
      <section id="home" className="slide on overflow-hidden bg-paper">
        <div className="site-container w-full">
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
            <div>
              <h1 className="display-1 text-ink">
                <span className="rise-line sm:whitespace-nowrap"><span>Deen ke sath,</span></span>{" "}
                <span className="rise-line"><span className="text-flame" style={delay(0.12)}>duniya bhi.</span></span>
              </h1>
              <p className="fade-in mt-6 max-w-[33rem] text-lg leading-relaxed text-ink-soft sm:text-xl" style={delay(0.5)}>
                Who is Fatima Foundation gives the children and youth of our community a
                modern education alongside their faith, through learning centers inside
                our masjids, a school, and a programme that supports bright girls in their studies.
              </p>
              <div className="fade-in mt-8 flex flex-wrap gap-3" style={delay(0.65)}>
                <Link href="/donate" className="btn-primary">Donate now<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link href="/volunteer" className="btn-quiet">Volunteer with us</Link>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-[30rem]">
              <div className="relative">
                <div aria-hidden="true" className="blob-2 absolute inset-0 -rotate-6 scale-105 bg-rose" />
                <ShapedPhoto
                  shape="blob-1"
                  src={illustrations.hero.src}
                  alt={illustrations.hero.alt}
                  preload
                  sizes="(max-width: 1023px) 92vw, 480px"
                  position="70% center"
                  className="relative aspect-[5/4]"
                />
                <Sparks draw className="-left-2 -top-5 w-12 text-flame sm:-left-6 sm:w-14" style={delay(0.7)} />
                <DomeDoodle draw className="-top-7 right-6 w-14 rotate-6 text-crimson sm:w-16" style={delay(0.9)} />
                <HeartDoodle draw className="-right-1 bottom-10 w-9 rotate-12 text-flame sm:-right-4 sm:w-11" style={delay(1.1)} />
                <Squiggle draw className="-bottom-3 left-8 w-16 text-crimson sm:w-20" style={delay(1.2)} />
              </div>
              <figcaption className="mt-5 text-center text-sm text-ink-soft">AI-generated illustration</figcaption>
            </figure>
          </div>

          <dl className="fade-in mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-7 lg:mt-12 lg:grid-cols-4" style={delay(0.8)}>
            {headlineStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse sm:flex-row-reverse sm:items-baseline sm:justify-end sm:gap-3">
                <dt className="text-ink-soft">{stat.label}</dt>
                <dd className="font-display text-4xl leading-none text-crimson">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. About */}
      <section id="about" aria-labelledby="about-heading" className="slide overflow-hidden bg-oxblood text-white">
        <p aria-hidden="true" lang="ar" dir="rtl" className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none font-amiri text-[38vw] leading-none text-white/[0.06] lg:text-[26rem]">
          فاطمة
        </p>
        <div className="site-container relative w-full">
          <div className="max-w-[46rem]">
            <p data-in className="eyebrow !text-white/75">About Who is Fatima Foundation</p>
            <h2 data-in style={step(1)} id="about-heading" className="display-1 mt-5">Uplifting our <span className="mark">community</span></h2>
            <p data-in style={step(2)} className="mt-8 text-lg leading-relaxed text-white/85 sm:text-xl">
              Founded with the vision of uplifting our community, Who is Fatima Foundation
              is currently running Sakina Education &amp; Research Centers in {centers[0].place}{" "}
              ({centers[0].host}), {centers[1].place} ({centers[1].host}), and Jogipura, UP
              (Dargah-e-Alia). We are also running {edulight.name} in Jogipura.
            </p>
            <p data-in style={step(3)} className="mt-5 text-lg leading-relaxed text-white/85 sm:text-xl">
              Our dream is to establish education centers in every Shia Jama Masjid in
              Mumbai, ensuring quality education is accessible to all.
            </p>
            <p data-in style={step(4)} className="mt-8">
              <Link href="/about" className="btn-light">About the foundation<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </p>
          </div>
        </div>
      </section>

      {/* 3. Mission and vision */}
      <section id="mission" aria-labelledby="mission-heading" className="slide bg-blush">
        <div className="site-container grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p data-in className="eyebrow">Our vision</p>
            <h2 data-in style={step(1)} id="mission-heading" className="display-2 mt-5 text-ink">
              An education center at <span className="mark">every Shia Jama Masjid</span> in Mumbai
            </h2>
            <p data-in style={step(2)} className="mt-6 max-w-[33rem] text-lg leading-relaxed text-ink-soft">
              We want to establish Sakina Education &amp; Research Centers (SERCs) at every
              Shia Jama Masjid in Mumbai and provide quality education that builds skills,
              confidence, and opportunities for the next generation.
            </p>
            <p data-in style={step(3)} className="mt-7"><TextLink href="/about">More about us</TextLink></p>
          </div>

          <div>
            <p data-in style={step(2)} className="eyebrow">Our mission</p>
            <ul className="mt-5 space-y-4">
              {mission.map((item, index) => (
                <li key={item.text} data-in style={step(3 + index)} className="soft-card flex items-center gap-5 p-5 sm:p-6">
                  <span className="icon-blob shrink-0"><item.icon className="h-6 w-6" aria-hidden="true" /></span>
                  <p className="text-lg leading-snug text-ink">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Sakina Education & Research Centers */}
      <section id="centers" aria-labelledby="centers-heading" className="slide bg-paper">
        <div className="site-container w-full">
          <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p data-in className="eyebrow">Sakina Education &amp; Research Centers</p>
              <h2 data-in style={step(1)} id="centers-heading" className="display-2 mt-5 text-ink">
                Computer education, <span className="mark">inside the masjid</span>
              </h2>
            </div>
            <p data-in style={step(2)} className="max-w-[32rem] text-lg leading-relaxed text-ink-soft">
              Our SERCs provide modern education and skill development within the Shia
              community. They are located inside Shia Jama Masjids, making education
              accessible and safe.
            </p>
          </div>

          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {centers.map((center, index) => (
              <li key={center.key} data-in style={step(3 + index)} className="soft-card overflow-hidden border border-line">
                <ShapedPhoto shape="arch" src={center.image.src} alt={center.image.alt} sizes="(max-width: 767px) 92vw, 400px" className="relative mx-auto mt-5 aspect-[16/10] w-[calc(100%-2.5rem)] [@media(max-height:800px)]:aspect-[5/2]" />
                <div className="p-5 pt-4">
                  <h3 className="display-3 text-ink">{center.place}</h3>
                  <p className="mt-1 flex items-start gap-1.5 text-sm text-ink-soft"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />{center.host}</p>
                  <p className="mt-3 text-ink-soft"><span className="font-display text-3xl text-crimson">{center.value}</span> {center.label}</p>
                </div>
              </li>
            ))}
          </ul>

          <div data-in style={step(6)} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="flex flex-wrap gap-2" aria-label="Courses taught">
              {courses.map((course) => (
                <li key={course} className="rounded-full bg-rose/70 px-3 py-1 text-sm font-medium text-oxblood">{course}</li>
              ))}
            </ul>
            <TextLink href="/projects">See the centers</TextLink>
          </div>
          <p data-in style={step(6)} className="mt-3 text-xs text-ink-soft">The classroom and programme pictures on this page are AI-generated illustrations.</p>
        </div>
      </section>

      {/* 5. Edulight */}
      <section id="school" aria-labelledby="school-heading" className="slide bg-blush">
        <div className="site-container grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <figure data-in className="relative mx-auto w-full max-w-[32rem]">
            <ShapedPhoto shape="blob-2" src={edulight.image.src} alt={edulight.image.alt} sizes="(max-width: 1023px) 92vw, 512px" className="relative aspect-[5/4]" />
            <Sparks className="-left-3 -top-4 w-12 -rotate-12 text-flame sm:-left-6 sm:w-14" />
            <Squiggle className="-bottom-2 right-6 w-16 text-crimson sm:w-20" />
          </figure>

          <div>
            <p data-in style={step(1)} className="eyebrow">{edulight.name}</p>
            <h2 data-in style={step(2)} id="school-heading" className="display-2 mt-5 text-ink">
              A school for <span className="mark">rural children</span> in Jogipura
            </h2>
            <p data-in style={step(3)} className="mt-6 max-w-[33rem] text-lg leading-relaxed text-ink-soft">
              Edulight is a pre-primary and primary school that gives children in rural
              Uttar Pradesh access to structured education. It is affiliated with Delhi Board and focuses on quality teaching
              and community values. Its own building is under construction.
            </p>
            <dl data-in style={step(4)} className="mt-7 grid max-w-[30rem] grid-cols-2 gap-4">
              <div className="soft-card flex flex-col-reverse justify-end p-5">
                <dt className="mt-2 text-ink-soft">children enrolled</dt>
                <dd className="font-display text-4xl leading-none text-crimson">{edulight.enrolled}</dd>
              </div>
              <div className="soft-card flex flex-col-reverse justify-end p-5">
                <dt className="mt-2 text-ink-soft">sponsors a child&apos;s tuition for a year</dt>
                <dd className="font-display text-4xl leading-none text-crimson">{rupees(10500)}</dd>
              </div>
            </dl>
            <p data-in style={step(5)} className="mt-7"><TextLink href={edulight.href}>See the building progress</TextLink></p>
          </div>
        </div>
      </section>

      {/* 6. SUPER 20 */}
      <section id="super20" aria-labelledby="super20-heading" className="slide bg-paper">
        <div className="site-container grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p data-in className="eyebrow">Flagship programme</p>
            <h2 data-in style={step(1)} id="super20-heading" className="display-1 mt-4 text-ink">SUPER <span className="mark">20</span></h2>
            <p data-in style={step(2)} className="mt-6 max-w-[33rem] text-lg leading-relaxed text-ink-soft">
              SUPER 20 is our programme for bright girls from the community. We support
              them in their studies so they can achieve their dreams.
            </p>
            <ul data-in style={step(3)} className="mt-7 grid max-w-[34rem] gap-x-6 gap-y-4 sm:grid-cols-2">
              {super20Support.map((item) => (
                <li key={item.key} className="flex items-start gap-3">
                  <span className="icon-blob !h-10 !w-10 shrink-0"><Super20Icon name={item.key} /></span>
                  <p className="text-sm leading-snug text-ink-soft"><span className="block font-semibold text-ink">{item.title}</span>{item.text}</p>
                </li>
              ))}
            </ul>
            <p data-in style={step(4)} className="mt-8"><TextLink href="/projects#super20">About the programme</TextLink></p>
          </div>

          <div data-in style={step(2)} className="relative rounded-[2rem] bg-rose/60 p-8 sm:p-10">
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

      {/* 7. Women, and what's next */}
      <section id="next" aria-labelledby="next-heading" className="slide bg-blush">
        <div className="site-container grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p data-in className="eyebrow">Sakina Sewing Classes</p>
            <h2 data-in style={step(1)} id="next-heading" className="display-2 mt-5 text-ink">
              Skills that lead to <span className="mark">independence</span>
            </h2>
            <div data-in style={step(2)} className="soft-card mt-7 flex max-w-[34rem] items-center gap-5 overflow-hidden p-4 pr-6">
              <ShapedPhoto shape="blob-2" src={sewing.image.src} alt={sewing.image.alt} sizes="180px" className="relative aspect-square w-32 shrink-0 sm:w-40" />
              <div>
                <p className="font-display text-5xl leading-none text-crimson">{sewing.trained}+</p>
                <p className="mt-2 leading-snug text-ink-soft">
                  women trained in Jogipura, with sewing training, design workshops and
                  self-employment support.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p data-in style={step(2)} className="eyebrow flex items-center gap-2"><Sparkles className="h-4 w-4" aria-hidden="true" />What&apos;s next</p>
            <ul className="mt-5 border-t border-ink/15">
              {futurePlans.map((plan, index) => (
                <li key={plan.title} data-in style={step(3 + index)} className="border-b border-ink/15 py-5">
                  <h3 className="display-3 text-ink">{plan.title}</h3>
                  <p className="mt-1 text-ink-soft">{plan.text}</p>
                </li>
              ))}
            </ul>
            <p data-in style={step(6)} className="mt-7"><TextLink href="/projects">All projects and plans</TextLink></p>
          </div>
        </div>
      </section>

      {/* 8. The people */}
      <section id="people" aria-labelledby="people-heading" className="slide bg-paper">
        <div className="site-container w-full">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-in className="eyebrow">Dedicated people</p>
              <h2 data-in style={step(1)} id="people-heading" className="display-2 mt-5 text-ink">
                The people <span className="mark">behind the work</span>
              </h2>
            </div>
            <p data-in style={step(2)}><TextLink href="/about">Meet the team</TextLink></p>
          </div>

          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {people.map((person, index) => (
              <li key={person.name} data-in style={step(2 + index)} className="soft-card flex flex-col gap-6 border border-line p-7 sm:flex-row sm:p-8">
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
                  <ul className="mt-4 space-y-2 text-ink-soft">
                    {person.facts.map((fact) => (
                      <li key={fact} className="flex gap-2.5 leading-snug">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />{fact}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Give */}
      <section id="give" aria-labelledby="give-heading" className="slide bg-oxblood text-white">
        <div className="site-container w-full">
          <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p data-in className="eyebrow !text-white/75">Support our cause</p>
              <h2 data-in style={step(1)} id="give-heading" className="display-2 mt-5">
                Your support helps <span className="mark sm:whitespace-nowrap">a child study</span>
              </h2>
            </div>
            <p data-in style={step(2)} className="max-w-[32rem] text-lg leading-relaxed text-white/85">
              Every contribution brings us closer to our mission of educating the
              community. Give any amount, or choose a sponsorship.
            </p>
          </div>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {givingOptions.map((option, index) => (
              <li key={option.title} data-in style={step(3 + index)} className="rounded-3xl border border-white/20 bg-white/[0.07] p-6">
                <p className="font-display text-3xl leading-none sm:text-4xl">{rupees(option.amount)}</p>
                <p className="mt-1 text-sm text-white/70">{option.interval}</p>
                <h3 className="mt-4 font-semibold">{option.title}</h3>
                <p className="mt-1 text-sm leading-snug text-white/80">{option.short}</p>
              </li>
            ))}
          </ul>

          <div data-in style={step(7)} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/donate" className="btn-light">Donate now<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <p className="max-w-[44rem] text-sm leading-relaxed text-white/80">
              The foundation lists registration under sections 12A &amp; 80G. We hold an{" "}
              <a href={foundation.ijazaImage} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4">
                ijaza from Grand Ayatullah Sayyid Ali Husaini Sistani
              </a>{" "}
              to collect Sahme Imam, and accept Sahme Sadat for Sadat students and Sadqa of Imame Zamana (atfs).
            </p>
          </div>
        </div>
      </section>

      {/* 10. Take part */}
      <section id="take-part" aria-labelledby="take-part-heading" className="slide bg-blush">
        <div className="site-container w-full">
          <p data-in className="eyebrow">Take part</p>
          <h2 data-in style={step(1)} id="take-part-heading" className="display-2 mt-5 text-ink">
            Give your time, <span className="mark">learn with us</span>
          </h2>

          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            <article data-in style={step(2)} className="soft-card relative flex flex-col p-7">
              <span className="icon-blob"><HandHeart className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="display-3 mt-5 text-ink"><Link href="/volunteer" className="after:absolute after:inset-0">Volunteer</Link></h3>
              <p className="mt-2 leading-relaxed text-ink-soft">
                Share your skills in teaching, management, or fundraising at our centers in
                Malwani, Mira Road, and Jogipura.
              </p>
              <ArrowRight className="mt-auto h-5 w-5 pt-1 text-crimson" aria-hidden="true" />
            </article>

            <article data-in style={step(3)} className="soft-card relative flex flex-col p-7">
              <span className="icon-blob"><CalendarDays className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="display-3 mt-5 text-ink"><Link href="/events" className="after:absolute after:inset-0">Events and quizzes</Link></h3>
              <p className="mt-2 leading-relaxed text-ink-soft">
                Participate in our interactive quizzes and webinars to learn, grow, and
                connect with the community.
              </p>
              <ArrowRight className="mt-auto h-5 w-5 pt-1 text-crimson" aria-hidden="true" />
            </article>

            <article data-in style={step(4)} className="soft-card relative flex flex-col p-7">
              <span className="icon-blob"><Images className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="display-3 mt-5 text-ink"><Link href="/gallery" className="after:absolute after:inset-0">Gallery</Link></h3>
              <p className="mt-2 leading-relaxed text-ink-soft">
                See photos from our centers, our school and our events.
              </p>
              <ArrowRight className="mt-auto h-5 w-5 pt-1 text-crimson" aria-hidden="true" />
            </article>
          </div>
        </div>
      </section>

      {/* 11. Contact and registration */}
      <section id="contact" aria-labelledby="contact-heading" className="slide bg-paper">
        <div className="site-container w-full">
          <div className="text-center">
            <h2 data-in id="contact-heading" className="display-2 text-ink">Get in <span className="mark">touch</span></h2>
            <p data-in style={step(1)} className="mx-auto mt-4 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
              Have questions about our programs or want to get involved? We are here to help.
            </p>
          </div>

          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            <div data-in style={step(2)} className="rounded-3xl bg-oxblood p-7 text-white">
              <h3 className="display-3">Mumbai</h3>
              <ul className="mt-4 space-y-3 text-white/85">
                {centers.slice(0, 2).map((center) => (
                  <li key={center.key} className="flex gap-2.5"><MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />{center.address}</li>
                ))}
              </ul>
              <h3 className="display-3 mt-6">Uttar Pradesh</h3>
              <p className="mt-4 flex gap-2.5 text-white/85"><MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />{centers[2].address}</p>
            </div>

            <div data-in style={step(3)} className="rounded-3xl bg-blush p-7">
              <h3 className="display-3 text-ink">Talk to us</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex flex-wrap items-center gap-x-2.5 gap-y-1"><Phone className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" /><a href={foundation.phone.href} className="whitespace-nowrap font-semibold text-ink underline underline-offset-4">{foundation.phone.display}</a><span className="whitespace-nowrap text-sm text-ink-soft">Phone / WhatsApp</span></li>
                <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" /><a href={`mailto:${foundation.email}`} className="break-all font-semibold text-ink underline underline-offset-4">{foundation.email}</a></li>
              </ul>
              <p className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Send a message</Link>
                <Link href="/donate" className="btn-quiet">Donate</Link>
              </p>
            </div>

            <dl data-in style={step(4)} className="rounded-3xl border border-line p-7">
              {registration.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-b border-line py-2.5 first:pt-0 last:border-0 last:pb-0">
                  <dt className="shrink-0 text-sm text-ink-soft">{term}</dt>
                  <dd className="text-right text-sm font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
