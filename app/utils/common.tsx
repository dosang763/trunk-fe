import { EnumRarity } from "../classes/Marketplace";
import { TMisstionReferral } from "../classes/Referral";
import { TBenefitType } from "../classes/User";
import CommonCollectionIcon from "../components/icons/Characters/CommonCollectionIcon";
import EpicCollectionIcon from "../components/icons/Characters/EpicCollectionIcon";
import LegendaryCollectionIcon from "../components/icons/Characters/LegendaryCollectionIcon";
import RareCollectionIcon from "../components/icons/Characters/RareCollectionIcon";
import CommonIcon from "../components/icons/CommonIcon";
import EpicIcon from "../components/icons/EpicIcon";
import HeroicBigIcon from "../components/icons/HeroicBigIcon";
import HeroicIcon from "../components/icons/HeroicIcon";
import LegendaryIcon from "../components/icons/LegendaryIcon";
import RareIcon from "../components/icons/RareIcon";
import { SGTIcon } from "../components/icons/SGTIcon";
import { SRTIcon } from "../components/icons/SRTIcon";

export const removeEmptyProperties = (obj: {
  [key: string]: string | number | Array<string> | undefined | boolean;
}) => {
  return Object.fromEntries(Object.entries(obj).filter(([, value]) => value !== ""));
};

export const getTokenName = (tokenId?: string) => {
  if (tokenId === "0") {
    return "EP";
  } else if (tokenId === "1") {
    return "FLKZ";
  } else "";
};

export const getTokenIcon = (tokenId?: string) => {
  switch (tokenId) {
    case "0":
      return <SRTIcon />;
    case "1":
      return <SGTIcon />;
    default:
      return "";
  }
};

export const getRarity = (type: string, bigIcon = false): { name: string; icon: JSX.Element } => {
  switch (type) {
    case "0":
      return {
        name: "Common",
        icon: <CommonIcon className="h-[20px]" />,
      };
    case "1":
      return {
        name: "Rare",
        icon: <RareIcon className="h-[20px]" />,
      };
    case "2":
      return {
        name: "Unique",
        icon: <EpicIcon className="h-[20px]" />,
      };
    case "3":
      return {
        name: "Heroic",
        icon: bigIcon ? (
          <HeroicBigIcon className="h-[20px]" />
        ) : (
          <HeroicIcon className="h-[20px]" />
        ),
      };
    case "4":
      return {
        name: "Legendary",
        icon: <LegendaryIcon className="h-[20px]" />,
      };
    default:
      return {
        name: "",
        icon: <></>,
      };
  }
};

export const getRaritySmall = (type: string): { name: string; icon: JSX.Element } => {
  switch (type) {
    case "0":
      return {
        name: "Common",
        icon: <CommonIcon className="w-8 h-8" />,
      };
    case "1":
      return {
        name: "Rare",
        icon: <RareIcon className="w-8 h-8" />,
      };
    case "2":
      return {
        name: "Unique",
        icon: <EpicIcon className="w-8 h-8" />,
      };
    case "3":
      return {
        name: "Heroic",
        icon: <HeroicIcon className="w-8 h-8" />,
      };
    case "4":
      return {
        name: "Legendary",
        icon: <LegendaryIcon className="w-8 h-8" />,
      };
    default:
      return {
        name: "",
        icon: <></>,
      };
  }
};

export const getRarityCollection = (type: string): { name: string; icon: JSX.Element } => {
  switch (type) {
    case "0":
      return {
        name: "Common",
        icon: <CommonCollectionIcon className="w-4 h-4" />,
      };
    case "1":
      return {
        name: "Rare",
        icon: <RareCollectionIcon className="w-4 h-4" />,
      };
    case "2":
      return {
        name: "Unique",
        icon: <EpicCollectionIcon className="w-4 h-4" />,
      };
    case "3":
      return {
        name: "Legendary",
        icon: <LegendaryCollectionIcon className="w-4 h-4" />,
      };
    default:
      return {
        name: "",
        icon: <></>,
      };
  }
};

export const getBonusAttribute = (itemType: string) => {
  switch (itemType) {
    case "0":
      return "Memory";
    case "1":
      return "Focus";
    case "2":
      return "Endurance";
    case "3":
      return "Luck";
    default:
      return "";
  }
};

export const getEquipmentName = (itemType: string) => {
  switch (itemType) {
    case "0":
      return "Hat";
    case "1":
      return "Glass";
    case "2":
      return "Medicine";
    case "3":
      return "Ring";
    default:
      return "";
  }
};

export const getBenefitType = (type?: TBenefitType) => {
  if (type === "daily_earning") {
    return "Daily earning";
  }
  return "Episodes limit";
};

export const getNftType = (nftType?: string) => {
  switch (nftType) {
    case "characters":
    case "character":
      return "Character";
    case "badge":
      return "Badge";
    case "equipment":
    case "equipments":
      return "Equipment";

    default:
      return "Character";
  }
};

export const getRequirementType = (type?: string) => {
  if (type === "minutes_read") {
    return "Minutes read";
  }

  return "Episode read";
};

export const getBackgroundColorRarity = (type: EnumRarity | string) => {
  switch (type) {
    case EnumRarity.common:
      return "bg-[#DEDEDE]";
    case EnumRarity.rare:
      return "bg-[#FFFACD]";
    case EnumRarity.unique:
      return "bg-[#D5F2BE]";
    case EnumRarity.heroic:
      return "bg-[#F2E4FF]";
    case EnumRarity.legendary:
      return "rarity-legendary text-white";
  }
};

export const convertMissionName = (value: TMisstionReferral) => {
  switch (value) {
    case "signup_for_toothree":
      return "Sign-up for TOO3";
    case "signup_for_toomics":
      return "Sign-up for Toomics";
    case "first_earning":
      return "First Earning";
    default:
      return "";
  }
};

export const convertNumbertoDate = (value: string[]) => {
  const date = value.map((item) => {
    switch (item) {
      case "0":
        return "Sun";
      case "1":
        return "Mon";
      case "2":
        return "Tue";
      case "3":
        return "Wed";
      case "4":
        return "Thu";
      case "5":
        return "Fri";
      case "6":
        return "Sat";
      default:
        return "";
    }
  });
  return date;
};

export const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
