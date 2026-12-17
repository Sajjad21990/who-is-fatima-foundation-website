import { illustrations } from "@/lib/config/illustrations";
import { impact } from "@/lib/config/impact";

/**
 * Names, places and published facts used across the public pages. Keep them
 * here so a correction is made once and every page agrees.
 */
export const foundation = {
  name: "Who is Fatima Foundation",
  motto: "Deen ke sath, duniya bhi.",
  phone: { display: "+91 99201 11072", href: "tel:+919920111072", whatsapp: "https://wa.me/919920111072" },
  email: "admin@whoisfatima.org",
  ijazaImage: "/images/common/ijaza.jpg",
} as const;

export const registration = [
  ["Registered name", "Who is Fatima Foundation"],
  ["Registered as", "Society, under the Societies Registration Act, 1860"],
  ["Registered at", "Palghar, Maharashtra, 25 May 2023"],
  ["Registration no.", "Palghar/0000199/2023"],
] as const;

const JOGIPURA = "Dargah-e-Alia, Najaf-e-Hind, Jogipura, Bijnor, UP";

/** The three Sakina Education & Research Centers. */
export const centers = [
  {
    key: "malwani",
    place: "Malwani, Malad",
    host: "Baqariya Shia Jama Masjid",
    address: "Baqariya Shia Jama Masjid, Malwani, Malad",
    mapQuery: "Baqariya+Shia+Jama+Masjid+Malwani+Mumbai",
    value: impact.baqariyaCourseCompletions,
    label: "students completed courses",
    description: "Providing modern education and skill development within the Shia community.",
    courses: ["Computer Basics", "Web Development", "Digital Literacy"],
    image: illustrations.malwani,
  },
  {
    key: "mira-road",
    place: "Mira Road",
    host: "Haidery Shia Jama Masjid",
    address: "Haidery Shia Jama Masjid, Mira Road",
    mapQuery: "Haidery+Shia+Jama+Masjid+Mira+Road",
    value: impact.haideryStudents,
    label: "students served",
    description: "Empowering youth with technical skills and career guidance.",
    courses: ["Computer Basics", "Web Development Crash Course", "Career Counseling"],
    image: illustrations.haidery,
  },
  {
    key: "jogipura",
    place: "Jogipura, Bijnor, UP",
    host: "Dargah-e-Alia, Najaf-e-Hind",
    address: JOGIPURA,
    // The spelling the map search has always used; change only after checking it still finds the place.
    mapQuery: "Dargah+E+Najaf+E+Hind+Jogipura+Bijnore",
    value: impact.jogipuraCourseCompletions,
    label: "course completions",
    description: "Bringing quality education to rural areas, with computer courses for local students.",
    courses: ["Computer Basics", "MS Office", "Typing"],
    image: illustrations.jogipura,
  },
] as const;

export const edulight = {
  name: "Edulight Global Academy",
  href: "/projects/edulight-global-academy",
  location: JOGIPURA,
  levels: ["Pre-Primary", "Primary"],
  enrolled: impact.edulightEnrolled,
  image: illustrations.school,
} as const;

export const sewing = {
  name: "Sakina Sewing Classes",
  location: JOGIPURA,
  trained: impact.sewingStudents,
  features: ["Sewing Training", "Design Workshops", "Self-Employment Support"],
  image: illustrations.sewing,
} as const;

export const super20Support = [
  { key: "fees", title: "College fees", text: "Full tuition support for higher education" },
  { key: "coaching", title: "Coaching", text: "Professional coaching and academic guidance" },
  { key: "mentorship", title: "Mentorship", text: "Dedicated mentors for personal growth" },
  { key: "hampers", title: "Monthly hampers", text: "Dry fruits, clothes, and essentials every month" },
] as const;

export const futurePlans = [
  { title: "A SERC at every Shia Jama Masjid in Mumbai", text: "So every child has access to computer education.", image: illustrations.haidery },
  { title: "A bigger Edulight", text: "Expanding to secondary and junior college levels.", image: illustrations.school },
  { title: "Hazrat Fatima Women's University", text: "A dedicated university for women's higher education.", image: illustrations.university },
] as const;

/** Sponsorships offered on the donate page. The donation itself is a bank or UPI transfer. */
export const givingOptions = [
  { title: "Sponsor a child's tuition", amount: 10500, interval: "a year", short: "Tuition and term fees at Edulight Global Academy.", detail: "₹9,000 tuition + ₹1,500 term fees at Edulight Global Academy." },
  { title: "Full child sponsorship", amount: 13000, interval: "a year", short: "Fees plus books, bag, uniform and stationery.", detail: "Tuition and term fees, plus ₹2,500 for books, bag, uniform and stationery." },
  { title: "Sponsor a SERC center", amount: 48000, interval: "a month", short: "Keep a Sakina Education & Research Center running.", detail: "Support a Sakina Education & Research Center." },
  { title: "Donate a classroom", amount: 500000, interval: "one time", short: "Classroom construction at Edulight Global Academy.", detail: "Support classroom construction at Edulight Global Academy." },
] as const;

export const rupees = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
