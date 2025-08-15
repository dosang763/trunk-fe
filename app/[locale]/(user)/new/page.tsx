import NewSection from "@/components/pages/new/NewSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - New",
  };
}

const Page = () => {
  return <NewSection />;
};

export default Page;
