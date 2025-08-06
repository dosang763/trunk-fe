import MyLibrary from "@/components/pages/my-library/MyLibrary";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Trunk - My Library",
  };
}

const Page = () => {
  return <MyLibrary />;
};

export default Page;
