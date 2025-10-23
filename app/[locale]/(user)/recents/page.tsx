import CompletedSection from "@/components/pages/recent/RecentSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Recents",
  };
}

const Page = () => {
  return <CompletedSection />;
};

export default Page;
