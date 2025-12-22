import ForYouSection from "@/components/pages/for-you/ForYouSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Recommended Comics and Webtoons for You – Smiletoon`,
    keywords: [
      "Smiletoon",
      "for you",
      "recommended comics",
      "recommended webtoons",
    ],
    description:
      "Get personalized recommendations for comics and webtoons on Smiletoon. Find your next favorite and start reading.",
  };
}

const Page = () => {
  return <ForYouSection />;
};

export default Page;
