import { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useContext } from "react";
import VerifyEmailPage from "../../app/components/VerifyEmail";
import AppContext from "../../app/contexts/AppContext";

const ResetPassword: NextPage = () => {
  const router = useRouter();
  const { token } = router.query;
  const { lang } = useContext(AppContext).state;

  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen p-5">
      <Head>
        <title>{lang["comp/verify-email"]}</title>
      </Head>
      <VerifyEmailPage token={token} />
    </div>
  );
};

export default ResetPassword;
