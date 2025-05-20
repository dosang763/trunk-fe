import cn from "classnames";

interface Props extends React.BaseHTMLAttributes<HTMLDivElement> {
  className?: string;
  bg?: string;
  title: string;
  colorTitle?: string;
  description?: React.ReactNode;
  customClass?: string;
  customTitleClass?: string;
  customHeightForBg?: string | number;
}

const DefaultLayoutTitleComponent = ({
  className,
  bg,
  title,
  colorTitle,
  description,
  children,
  customClass,
  customTitleClass,
  customHeightForBg,
}: Props): React.ReactElement => {
  return (
    <div
      className={
        className
          ? className
          : cn(
              "w-full pt-[60px] px-[20px] pb-[60px] 3xl:px-[0] 3xl:pt-[110px] 3xl:pb-[160px]",
              bg ? bg : "bg-[#000]",
              customClass ? customClass : "",
            )
      }
      style={{
        height: customHeightForBg ? customHeightForBg : "",
      }}
    >
      <div className={cn(`text-[${colorTitle ? colorTitle : "#000"}] text-center`)}>
        <div
          className={cn(
            "text-[44px] leading-[44px] 3xl:text-[65px] font-[900] 3xl:leading-[65px] mb-[40px]",
            customTitleClass ? customTitleClass : "",
          )}
        >
          {title}
        </div>
        {description}
      </div>
      {children}
    </div>
  );
};

export default DefaultLayoutTitleComponent;
