import Help from "@/components/pages/help/Help";
import { tabList } from "@/components/pages/help/helper";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Cookie Policy – Smiletoon`,
    keywords: ["Smiletoon", "cookie policy", "help"],
    description:
      "Learn how Smiletoon uses cookies to improve your experience and service performance.",
  };
}

const Page = () => {
  return <Help tab={tabList[5].value} />;
};

export default Page;
