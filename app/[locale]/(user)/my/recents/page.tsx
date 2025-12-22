import RecentSection from "@/components/pages/recent/RecentSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Recently Read Comics and Webtoons – Smiletoon`,
    keywords: ["Smiletoon", "recent reads"],
    description:
      "Continue where you left off and keep reading your recent comics and webtoons on Smiletoon.",
  };
}

const Page = () => {
  return <RecentSection />;
};

export default Page;
