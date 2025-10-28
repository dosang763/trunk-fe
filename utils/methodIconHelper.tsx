import AppleLoginIcon from "@/public/icons/apple-20.svg";
import AppleLoginIconLight from "@/public/icons/apple-light-20.svg";
import FacebookLoginIcon from "@/public/icons/facebook-blue-20.svg";
import GoogleIcon from "@/public/icons/google.svg";
import Google2Icon from "@/public/icons/google-2.svg";
import TwitterLoginIcon from "@/public/icons/x-twitter-20.svg";
import TwitterLoginIconDark from "@/public/icons/x-twitter-white-20.svg";
import EmailIcon from "@/public/icons/email-20.svg";
import EmailIconWhite from "@/public/icons/email-white-20.svg";
import { EUserLoginMethod } from "@/stores/auth/authSlice";

export const getLoginMethodIcon = (
  method: EUserLoginMethod | string,
  isDarkMode?: boolean,
  className?: string
) => {
  switch (method) {
    case EUserLoginMethod.GOOGLE:
      return <Google2Icon className={className} />;

    case EUserLoginMethod.FACEBOOK:
      return <FacebookLoginIcon className={`${className}`} />;

    case EUserLoginMethod.TWITTER:
      return isDarkMode ? (
        <TwitterLoginIconDark className={`${className}`} />
      ) : (
        <TwitterLoginIcon className={`${className}`} />
      );

    case EUserLoginMethod.APPLE:
      return isDarkMode ? (
        <AppleLoginIcon className={`${className}`} />
      ) : (
        <AppleLoginIconLight className={`${className}`} />
      );

    case EUserLoginMethod.NORMAL:
    case "email":
      return isDarkMode ? (
        <EmailIconWhite className={`${className}`} />
      ) : (
        <EmailIcon className={`${className}`} />
      );

    default:
      return isDarkMode ? (
        <EmailIcon className={`${className}`} />
      ) : (
        <EmailIconWhite className={`${className}`} />
      );
  }
};

export const getSocialMethodWelcome = (
  method: EUserLoginMethod | string,
  isDarkMode?: boolean,
  className?: string
) => {
  switch (method) {
    case EUserLoginMethod.GOOGLE:
      return <Google2Icon className={className} />;

    case EUserLoginMethod.FACEBOOK:
      return <FacebookLoginIcon className={`${className}`} />;

    case EUserLoginMethod.TWITTER:
      return isDarkMode ? (
        <TwitterLoginIcon className={`${className}`} />
      ) : (
        <TwitterLoginIconDark className={`${className}`} />
      );

    case EUserLoginMethod.APPLE:
      return isDarkMode ? (
        <AppleLoginIconLight className={`${className}`} />
      ) : (
        <AppleLoginIcon className={`${className}`} />
      );

    case EUserLoginMethod.NORMAL:
    case "email":
      return isDarkMode ? (
        <EmailIcon className={`${className}`} />
      ) : (
        <EmailIconWhite className={`${className}`} />
      );

    default:
      return isDarkMode ? (
        <EmailIcon className={`${className}`} />
      ) : (
        <EmailIconWhite className={`${className}`} />
      );
  }
};
