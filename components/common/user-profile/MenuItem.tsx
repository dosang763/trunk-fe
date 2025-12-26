import ChevronRight24Icon from "@/public/icons/chevron-right24.svg";

export interface MenuItemProps {
  title: string;
  icon: React.ReactNode;
  value?: string;
  onHandleClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

const MenuItem = ({
  icon,
  title,
  value,
  onHandleClick,
  className,
  children,
}: MenuItemProps) => {
  return (
    <div
      className={`flex flex-row items-center justify-between py-[5px] px-2.5 ${className}`}
      onClick={onHandleClick}
    >
      <div className="flex flex-row items-center gap-2.5 cursor-pointer">
        {icon}
        <div className="dark:text-white">{title}</div>
        {children}
      </div>
      <div className="flex flex-row items-center text-secondary/60">
        {value && (
          <div className="font-medium text-tiny leading-[130%] dark:text-neutral-gray8/60 relative">
            {value}
          </div>
        )}
        <ChevronRight24Icon
          className="cursor-pointer dark:text-[#F5F5F5]"
          onClick={onHandleClick}
        />
      </div>
    </div>
  );
};

export default MenuItem;
