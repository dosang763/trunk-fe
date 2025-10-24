import RecentSection from "@/components/pages/recent/RecentSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Recents",
  };
}

const Page = () => {
  return <RecentSection />;
};

export default Page;
