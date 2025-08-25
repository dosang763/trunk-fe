import LibraryIcon from "@/public/icons/icon-library.svg";
import MenuItem, { MenuItemProps } from "./MenuItem";
import { Link } from "@/i18n/routing";
import useAccessibility from "@/hooks/useAccessibility";
import { useTranslations } from "next-intl";

type TMyLibraryProps = Partial<MenuItemProps>;
const MyLibrary = ({ onHandleClick }: TMyLibraryProps) => {
  const { setIsExpandQuickPanel } = useAccessibility();
  const t = useTranslations("common");
  return (
    <Link href="/my-library" passHref onClick={() => setIsExpandQuickPanel()}>
      <MenuItem
        title={t("my-profile.my-library")}
        icon={<LibraryIcon className="dark:text-white" />}
        onHandleClick={onHandleClick}
      />
    </Link>
  );
};

export default MyLibrary;
