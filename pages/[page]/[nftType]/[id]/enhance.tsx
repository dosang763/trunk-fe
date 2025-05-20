import { NextPage } from "next";
import { EnhanceCharacterPage } from "../../../../app/components/EnhanceCharacter";
import DefaultLayout from "../../../../app/components/layouts/DefaultLayout";
import Protector from "../../../../app/components/layouts/Protector";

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
