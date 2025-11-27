import LogoTrunkIcon from "@/public/icons/logo-card-light.svg";
import LogoTrunkDarkIcon from "@/public/icons/logo-card-dark2.svg";
import classNames from "classnames";
import { useTheme } from "@/hooks/useTheme";
interface LogoPlaceholderProps {
  className?: string;
}
const LogoPlaceholder = ({ className }: LogoPlaceholderProps) => {
  const { isDarkMode } = useTheme();
  return (
    <div
      className={classNames(
        "flex justify-center items-center bg-neutral-gray4 dark:bg-secondary2 rounded-[5px]",
        className
      )}
    >
      {isDarkMode ? <LogoTrunkDarkIcon /> : <LogoTrunkIcon />}
    </div>
  );
};

export default LogoPlaceholder;
