import ChevronRight24Icon from "@/public/icons/chevron-right24.svg";

interface MenuItemProps {
  title: string;
  icon: React.ReactNode;
  value?: string;
}

const MenuItem = ({ icon, title, value }: MenuItemProps) => {
  return (
    <div className="flex flex-row items-center justify-between py-[5px] px-2.5">
      <div className="flex flex-row items-center gap-2.5">
        {icon}
        <div>{title}</div>
      </div>
      <div className="flex flex-row items-center text-secondary/60">
        {value && (
          <div className="font-medium text-tiny leading-[130%]">{value}</div>
        )}
        <ChevronRight24Icon className="cursor-pointer" />
      </div>
    </div>
  );
};

export default MenuItem;
