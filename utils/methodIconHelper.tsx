import AppleLoginIcon from "@/public/icons/apple.svg";
import AppleLoginIconLight from "@/public/icons/apple-light.svg";
import FacebookLoginIcon from "@/public/icons/facebook-blue.svg";
import GoogleIcon from "@/public/icons/google.svg";
import TwitterLoginIcon from "@/public/icons/x-twitter.svg";
import TwitterLoginIconDark from "@/public/icons/x-twitter-white.svg";
import EmailIcon from "@/public/icons/email.svg";
import EmailIconWhite from "@/public/icons/email-white.svg";
import { EUserLoginMethod } from "@/stores/auth/authSlice";
import { useTheme } from "@/hooks/useTheme";

export const getLoginMethodIcon = (
  method: EUserLoginMethod | string,
  className?: string
) => {
  const { isDarkMode } = useTheme();

  switch (method) {
    case EUserLoginMethod.GOOGLE:
      return <GoogleIcon className={className} />;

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
