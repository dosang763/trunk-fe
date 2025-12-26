import Home from "@/components/pages/home";
import { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Smiletoon - Read Comics and Webtoons Online",
    keywords: [
      "Smiletoon",
      "comics online",
      "webtoons",
      "read comics",
      "read webtoons",
    ],
    description:
      "Read popular comics and webtoons online at Smiletoon. Discover stories across genres and start reading instantly.",
  };
}

const Page = () => {
  return <Home />;
};

export default Page;
