import SettingIcon from "@/public/icons/icon-setting.svg";
import MenuItem from "./MenuItem";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import useAccessibility from "@/hooks/useAccessibility";

const Setting = () => {
  const t = useTranslations("common");
  const router = useRouter();
  const { setIsExpandQuickPanel } = useAccessibility();

  const handleAccountSettingsClick = () => {
    setIsExpandQuickPanel();
    router.push("/my/manage-account?tab=account");
  };

  return (
    <MenuItem
      title={t("manage-account.account")}
      icon={<SettingIcon className="dark:text-white" />}
      onHandleClick={handleAccountSettingsClick}
    />
  );
};

export default Setting;
