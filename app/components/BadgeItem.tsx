import cn from "classnames";
import Link from "next/link";
import { useCallback, useContext } from "react";
import { TBenefitType } from "../classes/User";
import AppContext from "../contexts/AppContext";
import { getBenefitType, getTokenIcon, getTokenName } from "../utils/common";
import { formatIntBalance } from "../utils/format";
import CheckBox from "./bases/CheckBox";
import Panel from "./commons/Panel";

interface Props {
  title: string;
  image: string;
  link?: string;
  priceAmount?: string | number;
  priceToken?: string;
  benefitAmount?: string | number;
  benefitType?: TBenefitType;
  idItem: string | number;
  className?: string;
  isCheck?: boolean;
  handleChecked?: () => void;
  groupClassName?: {
    imageClassName?: string;
  };
  inClaimRequest?: boolean;
}

const BadgeItem = ({
  title,
  image,
  link,
  priceAmount,
  priceToken,
  benefitAmount,
  benefitType,
  idItem,
  className,
  isCheck,
  handleChecked,
  groupClassName,
}: Props) => {
  const renderChildren = useCallback(() => {
    const { lang } = useContext(AppContext).state;
    return (
      <Panel
        className={cn(
          "w-full pb-8 transition-all",
          {
            "lg:hover:shadow-lg lg:hover:scale-[1.15]": link,
            "cursor-pointer": link,
          },
          className,
        )}
        onClick={handleChecked}
      >
        <div
          className={cn(
            "bg-cover bg-no-repeat bg-center rounded-t-xl h-item-thumbnail-h w-full relative",
            groupClassName?.imageClassName,
          )}
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute top-4 left-5 flex gap-2">
            <div className=" bg-black/30 py-1 px-2 rounded-md text-white text-h10 font-bold">
              #{idItem}
            </div>
          </div>

          {!link && handleChecked && (
            <div className="absolute top-4 right-5">
              <CheckBox
                checked={isCheck}
                onClick={handleChecked}
                groupClassName={{ boxClassName: "!border-black/30" }}
              />
            </div>
          )}
        </div>
        <div className="px-5">
          <div className="text-h7 mt-5 text-black dark:text-white font-semibold">{title}</div>

          <div className="mt-3 flex flex-col gap-2">
            {priceAmount && (
              <div className="flex justify-between items-center">
                <div className="text-black/30 dark:text-[#595B5F] text-h10">{lang["sb/price"]}</div>
                <div className="mt-1 flex items-center text-h9 font-semibold whitespace-nowrap dark:text-white">
                  {`${formatIntBalance(priceAmount)} ${getTokenName(priceToken)}`}
                  <div className="w-4 h-4 ml-1">{getTokenIcon(priceToken)}</div>
                </div>
              </div>
            )}
            <div className="flex justify-between items-center">
              <div className="text-black/30 dark:text-[#595B5F] text-h10">
                {lang["common/benefit"]}
              </div>
              <div className="mt-1 text-h9 font-semibold dark:text-white text-right">
                <div className="flex justify-end">
                  <div className="text-secondary-2">{`${benefitAmount}%`}</div>
                  &nbsp;Bonus
                  <br />
                </div>
                {`${getBenefitType(benefitType)}`}
              </div>
            </div>
          </div>
        </div>
      </Panel>
    );
  }, [
    link,
    className,
    handleChecked,
    groupClassName?.imageClassName,
    image,
    idItem,
    isCheck,
    title,
    priceAmount,
    priceToken,
    benefitAmount,
    benefitType,
  ]);

  return link ? <Link href={link}>{renderChildren()}</Link> : renderChildren();
};

export default BadgeItem;
