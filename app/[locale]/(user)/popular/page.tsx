import PopularSection from "@/components/pages/popular/PopularSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Popular",
  };
}

const Page = () => {
  return <PopularSection />;
};

export default Page;
