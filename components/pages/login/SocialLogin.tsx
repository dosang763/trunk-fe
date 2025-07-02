import { useCallback } from "react";
import AppleLoginIcon from "@/public/icons/apple.svg";
import FacebookLoginIcon from "@/public/icons/facebook.svg";
import GoogleIcon from "@/public/icons/google.svg";
import TwitterLoginIcon from "@/public/icons/x-twitter.svg";

interface Props {
  title?: string;
  isSyncSNS?: boolean;
}

const SocialLogin = ({ title }: Props) => {
  // const {
  //   myProfile: { userProfile },
  // } = useAppSelector((state) => state.profile);
  // const dispatch = useAppDispatch();
  // const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);
  const listLoginSNS = [
    {
      url: "/google",
      icon: <GoogleIcon className="" />,
      class:
        "bg-white border-[1px] border-secondary/30 dark:border-Label-Quaternary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
    },
    {
      url: "/apple",
      icon: <AppleLoginIcon className="fill-white" />,
      class:
        "bg-black border-[1px] border-secondary/30 dark:border-Label-Quaternary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
    },
    {
      url: "/twitter",
      icon: <TwitterLoginIcon className="fill-[#0C0C0D]" />,
      class:
        "bg-white border-[1px] border-secondary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
    },
    {
      url: "/facebook",
      icon: <FacebookLoginIcon className="fill-white" />,
      class:
        "bg-[#0866FF] border-[1px] border-secondary/30 w-[60px] h-[60px] flex justify-center items-center rounded-[999px] cursor-pointer",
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

  const handleLoginWithSNS = useCallback((url: string) => {
    console.log(url);
    // is Closing
    // const left = window.innerWidth / 2 - 250;
    // const top = window.innerHeight / 2 - 250;
    // if (!isSyncSNS)
    //   window.open(
    //     `${process.env.NEXT_PUBLIC_LOGIN_SOCIAL_URL}${url}?ref=${refStorage ? refStorage : ""}`,
    //     "",
    //     `width=500,height=500,top=${top},left=${left}`
    //   );
    // else {
    //   window.open(
    //     `${process.env.NEXT_PUBLIC_LOGIN_SOCIAL_URL}${url}?ref=${
    //       refStorage ? refStorage : ""
    //     }&uuid=${userProfile?.userToomics?.relationUuid}`,
    //     "",
    //     `width=500,height=500,top=${top},left=${left}`
    //   );
    //   dispatch(modalSliceActions.shiftFromQueue());
    // }
  }, []);

  return (
    <div>
      {title && (
        <div className="flex justify-center items-center mt-[30px] mb-[20px]">
          <div className="border-t-[1px] flex-1 border-black/10 dark:border-white/10"></div>
          <div className="px-[10px] text-Label-Secondary/60 dark:text-white/70 title-small-b">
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
