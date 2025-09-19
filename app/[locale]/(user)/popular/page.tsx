import DailySection from "@/components/pages/daily/DailySection";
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
