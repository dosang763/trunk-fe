import { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useContext } from "react";
import ResetPasswordComponent from "../../app/components/ResetPassword";
import AppContext from "../../app/contexts/AppContext";

const ResetPassword: NextPage = () => {
  const router = useRouter();
  const { token } = router.query;
  const { lang } = useContext(AppContext).state;

  return (
    <div>
      <Head>
        <title>{lang["comp/reset-password"]}</title>
      </Head>
      <div>
        <ResetPasswordComponent token={token} />
      </div>
    </div>
  );
};

export default ResetPassword;
