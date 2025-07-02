import Bell24Icon from "@/public/icons/bell24.svg";
import Moon24Icon from "@/public/icons/moon24.svg";

import MenuItem from "./MenuItem";

const AccessibilityMore = () => {
  return (
    <div className="flex flex-col gap-2.5 mb-5">
      <MenuItem title="Notifications" icon={<Bell24Icon />} />
      <MenuItem title="Theme" icon={<Moon24Icon />} />
    </div>
  );
};

export default AccessibilityMore;
