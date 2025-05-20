import classNames from "classnames";
import { useRouter } from "next/router";
import React, { useContext } from "react";
import AppContext from "../contexts/AppContext";
import SiteWhiteLogo from "./icons/SiteWhiteLogo";
const LoginDecorator = (props: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const router = useRouter();

  const { lang } = useContext(AppContext).state;
  return (
    <div
      className={classNames(props.className, "bg-cover bg-no-repeat bg-center h-screen")}
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/bg-login-v2.png)`,
      }}
    >
      <div className="w-full h-full text-center text-white flex justify-center items-center">
        <div className="text-[13px] leading-[16px] font-bold mb-[60px] xl:mb-[80px]">
          <div onClick={() => router.push("/")}>
            <SiteWhiteLogo className="w-[200px] h-[79px]" />
          </div>

          <div className="mt-[18px]">
            <div>{lang["about/intro-1"]}</div>
            <div>{lang["about/intro-2"]}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginDecorator;
