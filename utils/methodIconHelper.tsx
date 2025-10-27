import AppleLoginIcon from "@/public/icons/apple.svg";
import AppleLoginIconLight from "@/public/icons/apple-light.svg";
import FacebookLoginIcon from "@/public/icons/facebook-blue.svg";
import GoogleIcon from "@/public/icons/google.svg";
import Google2Icon from "@/public/icons/google.svg";
import TwitterLoginIcon from "@/public/icons/x-twitter.svg";
import TwitterLoginIconDark from "@/public/icons/x-twitter-white.svg";
import EmailIcon from "@/public/icons/email.svg";
import EmailIconWhite from "@/public/icons/email-white.svg";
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
