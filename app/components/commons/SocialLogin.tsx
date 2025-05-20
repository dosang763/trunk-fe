import { useCallback } from "react";
import GoogleIcon from "../icons/GoogleIcon";
import LineIcon from "../icons/LineIcon";
import YahooIcon from "../icons/YahooIcon";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { modalSliceActions } from "../../features/modal/modal";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";

interface Props {
  title?: string;
  isSyncSNS?: boolean;
}

const SocialLogin = ({ title, isSyncSNS = false }: Props) => {
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const dispatch = useAppDispatch();
  const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);
  const listLoginSNS = [
    {
      url: "/google",
      icon: <GoogleIcon className="w-[25px] h-[24px]" />,
      class:
        "bg-white border-[1px] border-[#0000001A] w-[50px] h-[50px] flex justify-center items-center rounded-[999px]",
    },
    // {
    //     url: "/facebook",
    //     icon: <FacebookLoginIcon className="fill-white w-[11px] h-[21px]" />,
    //     class: "bg-[#1877F2] border-[1px] border-[#0000001A] w-[50px] h-[50px] flex justify-center items-center rounded-[999px]",
    // },
    // {
    //     url: "/twitter",
    //     icon: <TwitterLoginIcon className="fill-white w-[21px] h-[17px]" />,
    //     class: "bg-black border-[1px] border-[#FFFFFF26] w-[50px] h-[50px] flex justify-center items-center rounded-[999px]",
    // },
    {
      url: "/line",
      icon: <LineIcon className="w-[21px] h-[21px]" />,
      class:
        "bg-[#06C755] border-[1px] border-[#0000001A] w-[50px] h-[50px] flex justify-center items-center rounded-[999px]",
    },
    {
      url: "/yahoo",
      icon: <YahooIcon className="fill-white w-[19px] h-[17px]" />,
      class:
        "bg-[#5F01D1] border-[1px] border-[#0000001A] w-[50px] h-[50px] flex justify-center items-center rounded-[999px]",
    },
    // {
    //     url: "/apple",
    //     icon: <AppleLoginIcon className="fill-white w-[16px] h-[21px]" />,
    //     class: "bg-black border-[1px] border-[#FFFFFF26] w-[50px] h-[50px] flex justify-center items-center rounded-[999px]",
    // },
  ];

  const handleLoginWithSNS = useCallback(
    (url: string) => {
      const left = window.innerWidth / 2 - 250;
      const top = window.innerHeight / 2 - 250;
      if (!isSyncSNS)
        window.open(
          `${process.env.NEXT_PUBLIC_LOGIN_SOCIAL_URL}${url}?ref=${refStorage ? refStorage : ""}`,
          "",
          `width=500,height=500,top=${top},left=${left}`,
        );
      else {
        window.open(
          `${process.env.NEXT_PUBLIC_LOGIN_SOCIAL_URL}${url}?ref=${
            refStorage ? refStorage : ""
          }&uuid=${userProfile?.userToomics?.relationUuid}`,
          "",
          `width=500,height=500,top=${top},left=${left}`,
        );
        dispatch(modalSliceActions.shiftFromQueue());
      }
    },
    [dispatch, isSyncSNS, userProfile, refStorage],
  );

  return (
    <div>
      <div className="flex justify-center items-center mt-[35px] mb-[20px]">
        {title && (
          <div className="border-t-[1px] flex-1 border-black/10 dark:border-white/10"></div>
        )}
        <div className="px-[15px] text-black/70 dark:text-white/70">{title || ""}</div>
        {title && (
          <div className="border-t-[1px] flex-1 border-black/10 dark:border-white/10"></div>
        )}
      </div>
      <div className="flex-wrap max-w-[70%] justify-center mx-auto md:mx-unset md:max-w-none md:flex-nowrap flex gap-[14px]">
        {listLoginSNS.map((ele) => (
          <div onClick={() => handleLoginWithSNS(ele.url)} key={ele.url} className={ele.class}>
            {ele.icon}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialLogin;
