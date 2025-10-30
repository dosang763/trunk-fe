import { useCallback, useEffect, useState } from "react";
import AppleLoginIcon from "@/public/icons/apple.svg";
import FacebookLoginIcon from "@/public/icons/facebook.svg";
import GoogleIcon from "@/public/icons/google.svg";
import TwitterLoginIcon from "@/public/icons/x-twitter.svg";
import { LOCAL_STORAGE_KEYS } from "@/classes/Storage";
import { useTranslations } from "next-intl";
import { useAppDispatch } from "@/stores/hook";
import {
  setSocialLoginError,
  clearSocialLoginError,
} from "@/stores/auth/socialService";

interface Props {
  title?: string;
  onClearErrors?: () => void;
  currentModalType?: string;
}

const SocialLogin = ({ title, onClearErrors, currentModalType }: Props) => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const [errorSignIn, setErrorSignIn] = useState<React.ReactNode>("");
  // const {
  //   myProfile: { userProfile },
  // } = useAppSelector((state) => state.profile);

  const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);
  const listLoginSNS = [
    {
      url: "/google",
      icon: <GoogleIcon className="" />,
      class:
        "bg-white border-[1px] border-secondary/30 dark:border-Label-Quaternary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
    },
    {
      url: "/facebook",
      icon: <FacebookLoginIcon className="fill-white" />,
      class:
        "bg-[#0866FF] border-[1px] border-secondary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
    },
    {
      url: "/twitter",
      icon: <TwitterLoginIcon className="fill-[#0C0C0D]" />,
      class:
        "bg-white border-[1px] border-secondary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
    },
    {
      url: "/apple",
      icon: <AppleLoginIcon className="fill-white" />,
      class:
        "bg-black border-[1px] border-secondary/30 dark:border-Label-Quaternary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
    },

    // {
    //   url: "/line",
    //   icon: <LineIcon className="w-[21px] h-[21px]" />,
    //   class:
    //     "bg-[#06C755] border-[1px] border-[#0000001A] w-[60px] h-[60px] flex justify-center items-center rounded-[999px]",
    // },
    // {
    //   url: "/yahoo",
    //   icon: <YahooIcon className="fill-white w-[19px] h-[17px]" />,
    //   class:
    //     "bg-[#5F01D1] border-[1px] border-[#0000001A] w-[60px] h-[60px] flex justify-center items-center rounded-[999px]",
    // },
  ];

  const handleLoginWithSNS = useCallback(
    (url: string) => {
      // Clear all error states when clicking on SNS login
      dispatch(clearSocialLoginError());
      onClearErrors?.();
      setErrorSignIn("");

      // Save current modal type to localStorage before redirecting (for mobile error handling)
      if (currentModalType) {
        localStorage.setItem("social_login_modal_type", currentModalType);
      }

      const loginUrl = `${
        process.env.NEXT_PUBLIC_API_URL
      }/auth/social${url}?ref=${refStorage ?? ""}`;
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        window.location.href = loginUrl;
      } else {
        const left = window.innerWidth / 2 - 250;
        const top = window.innerHeight / 2 - 250;

        window.open(
          loginUrl,
          "_blank",
          `width=500,height=500,top=${top},left=${left},noopener,noreferrer`
        );
      }
    },
    [refStorage, dispatch, onClearErrors, currentModalType]
  );

  return (
    <div>
      {title && (
        <div className="flex justify-center items-center mt-[30px] mb-[20px]">
          <div className="border-t-[1px] flex-1 border-black/10 dark:border-white/10"></div>
          <div className="px-[10px] text-Label-Secondary/60 dark:text-white/70 text-sm">
            {title || ""}
          </div>
          <div className="border-t-[1px] flex-1 border-black/10 dark:border-white/10"></div>
        </div>
      )}

      <div className="flex-wrap justify-center mx-auto md:mx-unset md:max-w-none md:flex-nowrap flex gap-[14px]">
        {listLoginSNS.map((ele) => (
          <div
            onClick={() => handleLoginWithSNS(ele.url)}
            key={ele.url}
            className={ele.class}
          >
            {ele.icon}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialLogin;
