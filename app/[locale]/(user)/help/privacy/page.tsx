import Help from "@/components/pages/help/Help";
import { tabList } from "@/components/pages/help/helper";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Privacy Policy – Smiletoon`,
    keywords: ["Smiletoon", "privacy policy", "help"],
    description:
      "Read Smiletoon Privacy Policy and learn how we handle and protect your data.",
  };
}

const Page = () => {
  return <Help tab={tabList[4].value} />;
};

export default Page;
