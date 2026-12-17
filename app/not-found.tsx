import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      title="We can't find that page"
      lead="The page may have moved, or the address may be mistyped."
    >
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">Go to the home page<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <Link href="/contact" className="btn-quiet">Contact us</Link>
      </div>
    </PageHero>
  );
}
