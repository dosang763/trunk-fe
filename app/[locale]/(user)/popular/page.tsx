import PopularSection from "@/components/pages/popular/PopularSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Popular Comics and Webtoons - Smiletoon",
    keywords: ["Smiletoon", "popular comics", "popular webtoons"],
    description:
      "Explore the most popular comics and webtoons on Smiletoon. See what readers love and start reading online.",
  };
}

const Page = () => {
  return <PopularSection />;
};

export default Page;
