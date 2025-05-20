import { NextPage } from "next";
import Protector from "../../../app/components/layouts/Protector";
import DefaultLayout from "../../../app/components/layouts/DefaultLayout";
import { EnhanceCharacterPage } from "../../../app/components/EnhanceCharacter";

const EnhancePage: NextPage = () => {
  return (
    <Protector>
      <DefaultLayout title="Enhance" description="Read profile" bHeaderAlwaysOnTop>
        <EnhanceCharacterPage />
      </DefaultLayout>
    </Protector>
  );
};

export default EnhancePage;
