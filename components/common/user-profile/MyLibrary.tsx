import Globe1Icon from "@/public/icons/globe-01.svg";
import MenuItem, { MenuItemProps } from "./MenuItem";
import Link from "next/link";
import useAccessibility from "@/hooks/useAccessibility";

type TMyLibraryProps = Partial<MenuItemProps>;
const MyLibrary = ({ onHandleClick }: TMyLibraryProps) => {
  const { setIsExpandQuickPanel } = useAccessibility();

  return (
    <Link href="/my-library" passHref onClick={() => setIsExpandQuickPanel()}>
      <MenuItem
        title="My Library"
        icon={<Globe1Icon />}
        onHandleClick={onHandleClick}
      />
    </Link>
  );
};

export default MyLibrary;
