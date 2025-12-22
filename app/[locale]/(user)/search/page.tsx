import Search from "@/components/pages/search/Search";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Search Comics and Webtoons – Smiletoon",
    keywords: ["Smiletoon", "search comics", "search webtoons"],
    description:
      "Search comics and webtoons by title, genre, or keyword on Smiletoon and find what you want to read.",
  };
}

const Page = () => {
  return <Search />;
};

export default Page;
