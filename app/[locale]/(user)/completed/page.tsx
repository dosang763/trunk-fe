import CompletedSection from "@/components/pages/completed/CompletedSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Completed",
  };
}

const Page = () => {
  return <CompletedSection />;
};

export default Page;
