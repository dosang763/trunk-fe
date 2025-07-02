import Globe1Icon from "@/public/icons/globe-01.svg";
import MenuItem, { MenuItemProps } from "./MenuItem";

type TMyLibraryProps = Partial<MenuItemProps>;
const MyLibrary = ({ onHandleClick }: TMyLibraryProps) => {
  return (
    <MenuItem
      title="My Library"
      icon={<Globe1Icon />}
      onHandleClick={onHandleClick}
    />
  );
};

export default MyLibrary;
