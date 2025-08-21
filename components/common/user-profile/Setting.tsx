import SettingIcon from "@/public/icons/icon-setting.svg";
import MenuItem from "./MenuItem";
import { useTranslations } from "next-intl";

const Setting = () => {
  const t = useTranslations("common");
  return (
    <MenuItem
      title={t("my-profile.setting")}
      icon={<SettingIcon className="dark:text-white" />}
    />
  );
};

export default Setting;
