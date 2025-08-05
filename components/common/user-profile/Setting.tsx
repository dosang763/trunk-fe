import SettingIcon from "@/public/icons/icon-setting.svg";
import MenuItem from "./MenuItem";

const Setting = () => {
  return (
    <MenuItem
      title="Setting"
      icon={<SettingIcon className="dark:text-white" />}
    />
  );
};

export default Setting;
