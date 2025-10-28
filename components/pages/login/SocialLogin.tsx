import { useCallback, useEffect, useState } from "react";
import AppleLoginIcon from "@/public/icons/apple.svg";
import FacebookLoginIcon from "@/public/icons/facebook.svg";
import GoogleIcon from "@/public/icons/google.svg";
import TwitterLoginIcon from "@/public/icons/x-twitter.svg";
import { LOCAL_STORAGE_KEYS } from "@/classes/Storage";
import { useTranslations } from "next-intl";

interface Props {
  title?: string;
}

const SocialLogin = ({ title }: Props) => {
  const t = useTranslations("common");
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
    [refStorage]
  );

  // Listen for social login sanction-not-expired errors via BroadcastChannel
  useEffect(() => {
    const channel = new BroadcastChannel("login_sanction_error");

    channel.onmessage = (event) => {
      if (event.data.type === "SOCIAL_LOGIN_SANCTION_NOT_EXPIRED") {
        const supportEmail = t(
          "log-in.user-sanction-not-expired.support-email"
        );
        const subject = encodeURIComponent(
          t("log-in.user-sanction-not-expired.mailto-subject")
        );
        const body = encodeURIComponent(
          t("log-in.user-sanction-not-expired.mailto-body")
        );
        setErrorSignIn(
          <div className="text-sm text-center leading-5 text-primary2 dark:text-white bg-red1 dark:bg-red2 px-[5px] py-2.5 mt-4 rounded-lg">
            {t("log-in.user-sanction-not-expired.title")}
            <br />
            <div className="max-w-[285px] m-auto">
              {t("log-in.user-sanction-not-expired.message")}
            </div>
            <div className="text-blue mt-2.5">
              {t("log-in.user-sanction-not-expired.support-label")}{" "}
              <a
                href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}
                className="text-blue hover:underline"
              >
                {supportEmail}
              </a>
            </div>
          </div>
        );
      }
    };

    return () => {
      channel.close();
    };
  }, [t]);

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
      {errorSignIn &&
        (typeof errorSignIn === "string" ? (
          <span className="mt-1 text-base leading-5 text-error whitespace-pre-line">
            {errorSignIn}
          </span>
        ) : (
          errorSignIn
        ))}
    </div>
  );
};

export default SocialLogin;
