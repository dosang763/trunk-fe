import DailySection from "@/components/pages/daily/DailySection";
import PopularSection from "@/components/pages/popular/PopularSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Popular",
  };
}

const Page = () => {
  return <DailySection />;
};

export default Page;
