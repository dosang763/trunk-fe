import { EnumRarity } from "../../classes/Marketplace";
import { getBackgroundColorRarity, getRarity } from "../../utils/common";
import cn from "classnames";

type Props = {
  type: EnumRarity | string;
  customClass?: string;
  customTextInside?: string;
  bigIcon?: boolean;
};

const Rarity = (props: Props) => {
  const { type, customClass, customTextInside, bigIcon } = props;

  return (
    <div
      className={cn(
        "flex gap-[5px] px-[8px] rounded-[999px] items-center h-fit",
        getBackgroundColorRarity(type),
        customClass ? customClass : "",
      )}
    >
      <div
        className={cn(
          "text-[11px] leading-[16px] font-[600] py-[3.5px]",
          type === EnumRarity.legendary ? "text-white" : "dark:text-black",
          customTextInside ? customTextInside : "",
        )}
      >
        {getRarity(type || "", bigIcon).name}
      </div>
      {getRarity(type || "", bigIcon).icon}
    </div>
  );
};

export default Rarity;
