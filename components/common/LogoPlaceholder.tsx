import LogoTrunkIcon from "@/public/icons/logo-trunk.svg";

import classNames from "classnames";

interface LogoPlaceholderProps {
  className?: string;
}
const LogoPlaceholder = ({ className }: LogoPlaceholderProps) => {
  return (
    <div
      className={classNames(
        "flex justify-center items-center bg-neutral-gray4 rounded-[5px]",
        className
      )}
    >
      <LogoTrunkIcon className="text-neutral-gray5/12" />
    </div>
  );
};

export default LogoPlaceholder;
