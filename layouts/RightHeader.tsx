import Search1 from "@/public/icons/search-1.svg";
import Star1Icon from "@/public/icons/star-1.svg";

import { ThemeSwitcher } from "@/components/common/ThemeSwitcher";
import AppButton from "@/components/base/AppButton";
import LoginLogout from "@/components/common/user-profile/LoginLogout";
import { Link } from "@/i18n/routing";

export default function RightHeader() {
  return (
    <div>
      <div className="flex flex-row gap-[10px] items-center">
        <ThemeSwitcher />
        <Link href="/search" passHref>
          <div className="px-[9px] py-[8px] rounded-xl border border-[#EBEBF5]/30 cursor-pointer h-[36px] flex items-center justify-center">
            <Search1 />
          </div>
        </Link>
        <LoginLogout />
        <Link href="/subscription" passHref className="hidden md:flex w-1/2">
          <AppButton
            className="bg-btn-subscribe text-white rounded-[10px] border-0
            text-sm leading-5 font-extrabold! uppercase h-[36px] gap-1 transition-all duration-300 ease-in-out"
            variant="contained"
          >
            <Star1Icon className="fill-[#FFF786] stroke-[#CC4C5C] shrink-0" />
            Subscribe
          </AppButton>
        </Link>
      </div>
      {/* <ThemeSwitcher className="ml-8 flex 3xl:hidden" /> */}
      {/* <div className="3xl:hidden flex items-center">
          <div onClick={handleOnMenuBtnClicked}>
            <MenuIcon className="fill-icon relative w-[24px] h-[19px]" />
          </div>
        </div> */}
    </div>
  );
}
