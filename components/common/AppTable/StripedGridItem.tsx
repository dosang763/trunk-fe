import { ComponentPropsWithoutRef } from "react";

type StripedGridItemProps = {
  title: React.ReactNode;
  children: React.ReactNode;
  classNameElement?: string;
} & Omit<ComponentPropsWithoutRef<"div">, "title">;

export const StripedGridItem = ({
  title,
  children,
  classNameElement,
  ...props
}: StripedGridItemProps) => {
  return (
    <div className="flex flex-row min-h-10 items-stretch text-lg">
      <div className="px-5 py-2.5 flex flex-row items-start w-[220px] bg-[#BECBA01A] border-r border-neutral-gray5 font-medium">
        {title}
      </div>
      <div
        className={`px-5 py-2.5 flex-1 bg-white items-start overflow-hidden ${classNameElement}`}
        {...props}
      >
        {children}
      </div>
    </div>
  );
};
