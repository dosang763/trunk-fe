import { PropsWithChildren } from "react";

interface SectionGridProps {
  title: string;
}

const SectionGrid = ({
  title,
  children,
}: PropsWithChildren<SectionGridProps>) => {
  return (
    <div className="bg-white flex flex-row items-start gap-[60px] p-10 rounded-lg">
      <div className="max-w-[200px] w-full text-huge leading-[26px] font-bold text-primary2 shrink-0">
        {title}
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
};

export default SectionGrid;
