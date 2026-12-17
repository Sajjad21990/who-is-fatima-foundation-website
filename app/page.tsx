import { HomeDeck } from "@/components/home/HomeDeck";

export const revalidate = 600;

export const metadata = {
  title: "Home",
  description: "Who is Fatima Foundation - Empowering the community through education, healthcare, and skill development.",
};

export default function HomePage() {
  return <HomeDeck />;
}
