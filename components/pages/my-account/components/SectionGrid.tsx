import { PropsWithChildren } from "react";

interface SectionGridProps {
  title: string;
}

const SectionGrid = ({
  title,
  children,
}: PropsWithChildren<SectionGridProps>) => {
  return (
    <div className="bg-white dark:bg-secondary2  flex flex-col md:flex-row items-start gap-5 md:gap-[60px] p-5 md:p-10 rounded-lg">
      <div className="max-w-full md:max-w-[200px] w-full text-lg md:text-huge md:leading-[26px] font-bold text-primary2 shrink-0 dark:text-white">
        {title}
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
};

export default SectionGrid;
