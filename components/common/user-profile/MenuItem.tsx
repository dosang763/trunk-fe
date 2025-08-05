import ChevronRight24Icon from "@/public/icons/chevron-right24.svg";

export interface MenuItemProps {
  title: string;
  icon: React.ReactNode;
  value?: string;
  onHandleClick?: () => void;
}

const MenuItem = ({ icon, title, value, onHandleClick }: MenuItemProps) => {
  return (
    <div
      className="flex flex-row items-center justify-between py-[5px] px-2.5"
      onClick={onHandleClick}
    >
      <div className="flex flex-row items-center gap-2.5 cursor-pointer">
        {icon}
        <div className="dark:text-white">{title}</div>
      </div>
      <div className="flex flex-row items-center text-secondary/60">
        {value && (
          <div className="font-medium text-tiny leading-[130%] dark:text-neutral-gray8/60">
            {value}
          </div>
        )}
        <ChevronRight24Icon
          className="cursor-pointer dark:text-white"
          onClick={onHandleClick}
        />
      </div>
    </div>
  );
};

export default MenuItem;
