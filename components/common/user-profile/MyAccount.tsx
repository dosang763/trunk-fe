import Globe1Icon from "@/public/icons/globe-01.svg";
import MenuItem, { MenuItemProps } from "./MenuItem";

type TMyAccountProps = Partial<MenuItemProps>;
const MyAccount = ({ onHandleClick }: TMyAccountProps) => {
  return (
    <MenuItem
      title="My Account"
      icon={<Globe1Icon />}
      onHandleClick={onHandleClick}
    />
  );
};

export default MyAccount;
