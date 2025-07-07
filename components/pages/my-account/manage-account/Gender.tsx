import AppRadio from "@/components/base/AppRadio";
import SectionGrid from "../components/SectionGrid";
import { GENRE } from "@/constants/enum";
import AppCheckbox from "@/components/base/AppCheckbox";

const Gender = () => {
  return (
    <SectionGrid title="Gender">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-row items-center gap-5">
          <AppRadio name="gender" value={GENRE.MALE}>
            Male
          </AppRadio>
          <AppRadio name="gender" value={GENRE.FEMALE}>
            Female
          </AppRadio>
          <AppRadio name="gender" value={GENRE.OTHER}>
            I prefer not to say
          </AppRadio>
        </div>
        <div className="border-t border-secondary">
          <AppCheckbox className="mt-5" size="l">
            (optional) Agree to the Collection and Use of Personal Information
            More
          </AppCheckbox>
          <div className="mt-4 text-tiny leading-[130%] text-secondary/60 font-medium">
            Submission of this information is voluntary and will solely be used
            for personalization purposes.
          </div>
        </div>
      </div>
    </SectionGrid>
  );
};

export default Gender;
