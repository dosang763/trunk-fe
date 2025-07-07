import AppToggle from "@/components/base/AppToggle";
import SectionGrid from "../components/SectionGrid";

const MatureContent = () => {
  return (
    <SectionGrid title="Mature Content">
      <div className="flex flex-row items-center justify-between gap-2.5 flex-1">
        <div className="flex flex-col gap-2.5">
          <div className="text-base leading-full text-primary2 font-medium">
            Show mature content (I’m over 18)
          </div>
          <div className="text-tiny leading-[130%] text-secondary/60 font-medium whitespace-pre-line">
            Mature stories may contain explicit content and adult themes.{"\n"}
            When this enabled, mature stories may be shown on home and Search.
          </div>
        </div>
        <AppToggle className="" />
      </div>
    </SectionGrid>
  );
};

export default MatureContent;
