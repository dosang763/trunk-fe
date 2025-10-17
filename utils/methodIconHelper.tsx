import AppleLoginIcon from "@/public/icons/apple.svg";
import FacebookLoginIcon from "@/public/icons/facebook-blue.svg";
import GoogleIcon from "@/public/icons/google.svg";
import LineIcon from "@/public/icons/line.svg";
import TwitterLoginIcon from "@/public/icons/x-twitter.svg";
import YahooIcon from "@/public/icons/yahoo.svg";
import EmailIcon from "@/public/icons/email.svg";
import AppleLoginEmail from "@/public/icons/apple-login-email.svg";
import { EUserLoginMethod } from "@/stores/auth/authSlice";

export const getLoginMethodIcon = (
  method: EUserLoginMethod | string,
  className?: string
) => {
  switch (method) {
    case EUserLoginMethod.GOOGLE:
      return <GoogleIcon className={className} />;

    case EUserLoginMethod.FACEBOOK:
      return <FacebookLoginIcon className={`fill-white ${className}`} />;

    case EUserLoginMethod.TWITTER:
      return <TwitterLoginIcon className={`fill-white ${className}`} />;

    case EUserLoginMethod.LINE:
      return <LineIcon className={className} />;

    case EUserLoginMethod.YAHOO:
      return <YahooIcon className={`fill-white ${className}`} />;

    case EUserLoginMethod.APPLE:
      return <AppleLoginIcon className={`fill-white ${className}`} />;

    case EUserLoginMethod.NORMAL:
    case "email":
      return <EmailIcon className={`fill-white ${className}`} />;

    default:
      return <AppleLoginEmail className={className} />;
  }
};
