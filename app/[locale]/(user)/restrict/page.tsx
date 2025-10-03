import RestrictedSection from "@/components/pages/restricted-access/RestrictedSection";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Restricted",
  };
}

const Page = () => {
  return <RestrictedSection />;
};

export default Page;
