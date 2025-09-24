import ForYouSection from "@/components/pages/for-you/ForYouSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - For You",
  };
}

const Page = () => {
  return <ForYouSection />;
};

export default Page;
