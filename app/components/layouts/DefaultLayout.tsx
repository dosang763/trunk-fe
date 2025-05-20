import cn from "classnames";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useCallback } from "react";
import { ROUTER } from "../../constants/route";
import { useAppSelector, useGlobalContainer } from "../../hooks/common";
import Header from "../commons/Header";
import { MainMenu } from "../commons/MainMenu";
import ReadToEarnCharacterWebtoon from "../ReadToEarnCharacterWebtoon";
const DynamicSidebar = dynamic(() => import("../commons/Sidebar"));

interface Props extends React.BaseHTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  bHeaderAlwaysOnTop?: boolean;
  headerNode?: React.ReactNode;
  footerNode?: React.ReactNode;
  bFooterOn?: boolean;
  showSidebar?: boolean;
}

export default function DefaultLayout({
  title,
  description,
  bHeaderAlwaysOnTop,
  headerNode,
  children,
  showSidebar,
}: Props): React.ReactElement {
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const authState = useAppSelector((state) => state.auth);
  const globalContainer = useGlobalContainer();

  const router = useRouter();

  const renderHeader = useCallback(() => {
    if (headerNode) return headerNode;
    return <Header bAlwaysOnTop={bHeaderAlwaysOnTop} />;
  }, [bHeaderAlwaysOnTop, headerNode]);

  const renderMain = useCallback(() => {
    return (
      <main
        className={cn(
          "relative w-full",
          "transition-transform duration-300",
          "bg-[#F2F2F2] dark:bg-[#0f0f0f] transition-colors",
          (router.pathname === ROUTER.MY_CHARACTERS ||
            router.pathname === "/[page]/[nftType]/[id]" ||
            router.pathname === "/marketplace/[nftType]/[id]") &&
            "lg:min-w-[1240px] lg:w-full",
        )}
      >
        {children}
      </main>
    );
  }, [children, router]);

  const renderMenu = useCallback(() => {
    if (!accessibilityState.bMenuOn) return null;
    if (!globalContainer) return null;
    return <MainMenu container={globalContainer} />;
  }, [accessibilityState.bMenuOn, globalContainer]);

  return (
    <div
      className={cn(
        "relative mx-auto w-full min-h-screen",
        "flex flex-col justify-start items-stretch",
        accessibilityState.theme,
      )}
    >
      {title ? (
        <Head>
          <title>{`${title} - TOO3`}</title>
          <meta name="description" content={description} />
        </Head>
      ) : (
        <Head>
          <title>TOO3</title>
        </Head>
      )}
      {renderHeader()}
      {authState.isAuth && router.pathname === ROUTER.WEBTOON && <ReadToEarnCharacterWebtoon />}
      {renderMenu()}
      <div
        className={cn(
          "relative w-full",
          "flex justify-start items-stretch",
          "min-h-contain-header",
        )}
      >
        {showSidebar && (
          <>
            {/* <div className="hidden lg:block">
                            <DynamicSidebar />
                        </div> */}
            <div className="block lg:hidden">
              <DynamicSidebar type="mobile" />
            </div>
          </>
        )}
        {renderMain()}
      </div>
    </div>
  );
}
