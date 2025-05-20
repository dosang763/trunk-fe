import { NextPage } from "next";
import DefaultLayout from "../app/components/layouts/DefaultLayout";
import TermsOfServiceComponent from "../app/components/TermsOfServiceComponent";

const TermOfService: NextPage = () => {
  return (
    <DefaultLayout title="Term Of Service" description="Read profile" bHeaderAlwaysOnTop>
      <div className="p-0 lg:py-12 px-0 lg:px-8 h-full">
        <TermsOfServiceComponent />
      </div>
    </DefaultLayout>
  );
};

export default TermOfService;
