import GenderIcon from "@/public/icons/icon-gender.svg";
import MenuItem from "./MenuItem";
import { useTranslations } from "next-intl";

const Gender = () => {
  const t = useTranslations("common");
  return (
    <MenuItem
      title={t("my-profile.gender")}
      icon={<GenderIcon className="dark:text-white" />}
      value="Unknown"
    />
  );
};

export default Gender;
