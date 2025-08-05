import GenderIcon from "@/public/icons/icon-gender.svg";
import MenuItem from "./MenuItem";

const Gender = () => {
  return (
    <MenuItem
      title="Gender"
      icon={<GenderIcon className="dark:text-white" />}
      value="Unknown"
    />
  );
};

export default Gender;
