import Search from "@/components/pages/search/Search";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Search",
  };
}

const Page = () => {
  return <Search />;
};

export default Page;
