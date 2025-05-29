import Link from "next/link";
import { useContext } from "react";
import AppContext from "../contexts/AppContext";


export const TermsAgreement = () => {

  const { lang } = useContext(AppContext).state;
  return (

    <div className="title-tiny-m text-Label-Tertiary dark:text-Dark-Label-Tertiary text-center">
      By creating an account, I agree to the <Link href="/terms-of-service">
        <a target="_blank" className="cursor-pointer underline">
          {lang["rule/terms-of-service"]}
        </a>
      </Link> and <Link href="/privacy-policy">
        <a target="_blank" className="cursor-pointer underline">
          {lang["rule/privacy"]}
        </a>
      </Link>. of TRUNK
    </div>
  );
};
