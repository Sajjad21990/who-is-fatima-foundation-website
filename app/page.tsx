import { HomeDeck } from "@/components/home/HomeDeck";

export const revalidate = 600;

export const metadata = {
  title: { absolute: "Who is Fatima Foundation" },
  description: "Who is Fatima Foundation uplifts the community through education and skill development.",
};

export default function HomePage() {
  return <HomeDeck />;
}
