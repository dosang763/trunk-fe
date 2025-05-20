import cn from "classnames";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect, useMemo } from "react";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { authActions } from "../features/auth/authSlice";
import {
  TCustomerServiceTabSelected,
  customerServiceAction,
} from "../features/profile/customerServiceSlice";
import { TRoute } from "../features/route/routeSlice";
import { useAuthentication } from "../hooks/authentication";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useConnectWallet, useWeb3Activity } from "../hooks/useWeb3Activity";
import CustomerServiceFAQ from "./CustomerServiceFAQ";
import CustomerServiceNotifications from "./CustomerServiceNotifications";
import CustomerServicePrivacyPolice from "./CustomerServicePrivacyPolice";
import CustomerServiceQA from "./CustomerServiceQA";
import CustomerServiceTermOfService from "./CustomerServiceTermOfService";
import WrongNetworkNotification from "./WrongNetworkNotification";
import SelectBox from "./bases/SelectBox";

type Props = {
  className?: string;
};

type Tab = {
  name: string;
  label: string;
  value: string;
};

const MyCostumerService = ({ className }: Props) => {
  const contextWeb3 = useWeb3Activity();
  const { account, isSupportedNetwork, isConnected } = useConnectWallet();
  const { lang } = useContext(AppContext).state;
  const {
    tabSelected,
    notification: { myActivitiesFilter, filters, idItemDetail },
    dataResource,
  } = useAppSelector((state) => state.customerService);
  const dispatch = useAppDispatch();
  const bAuthenticated = useAuthentication(false);
  const router = useRouter();
  const { tab, qaId } = router.query;

  const tabOptionsDesktop: Array<Tab> = useMemo(
    () => [
      {
        name: "notifications",
        label: lang["customer-service/notifications"] || "",
        value: ROUTER.HELP_NOTIFICATIONS,
      },
      {
        name: "faq",
        label: lang["customer-service/faq"] || "",
        value: ROUTER.HELP_TAB,
      },
      {
        name: "qa",
        label: lang["customer-service/1_1_q_and_a"] || "",
        value: ROUTER.HELP_QA,
      },
      {
        name: "term_of_service",
        label: lang["customer-service/term_of_service"] || "",
        value: ROUTER.HELP_TERM_OF_SERVICE,
      },
      {
        name: "privacy_policy",
        label: lang["customer-service/privacy_policy"] || "",
        value: ROUTER.HELP_PRIVACY_POLICY,
      },
    ],
    [lang],
  );

  const tabOptionsMobile: Array<Tab> = useMemo(
    () => [
      {
        name: "notifications",
        label: lang["customer-service/notifications-mobile"] || "",
        value: ROUTER.HELP_NOTIFICATIONS,
      },
      {
        name: "faq",
        label: lang["customer-service/faq"] || "",
        value: ROUTER.HELP_TAB,
      },
      {
        name: "qa",
        label: lang["customer-service/1_1_q_and_a"] || "",
        value: ROUTER.HELP_QA,
      },
      {
        name: "term_of_service",
        label: lang["customer-service/term_of_service-mobile"] || "",
        value: ROUTER.HELP_TERM_OF_SERVICE,
      },
      {
        name: "privacy_policy",
        label: lang["customer-service/privacy_policy-mobile"] || "",
        value: ROUTER.HELP_PRIVACY_POLICY,
      },
    ],
    [lang],
  );

  const handleSelectTab = useCallback(
    (tab: string) => {
      if (tab === "/help?tab=qa" && !bAuthenticated) {
        dispatch(authActions.setPreviousRoute("/help?tab=qa" as TRoute));
        router.push("/login");
      } else {
        router.push(tab);
      }
    },
    [bAuthenticated, dispatch, router],
  );

  const renderTabs = useCallback(
    (item: Tab, index: number) => {
      return (
        <div
          className={cn(
            "pb-3 flex flex-row items-center font-bold cursor-pointer whitespace-nowrap text-base",
            "snap-center",
            tab === item.name || (!tab && item.name === "notifications")
              ? "text-black dark:text-white border-b-[4px] border-black dark:border-white"
              : "text-black/50 dark:text-[#595B5F]",
          )}
          key={index}
          onClick={() => {
            handleSelectTab(item.value);
            dispatch(customerServiceAction.setIdItemDetail(null));
          }}
        >
          {item.label}
        </div>
      );
    },
    [dispatch, handleSelectTab, tab],
  );

  const renderAlerts = useCallback(() => {
    if (!isConnected) return;
    if (isSupportedNetwork) return;
    if (!account) return;
    return <WrongNetworkNotification contextWeb3={contextWeb3} />;
  }, [account, contextWeb3, isConnected, isSupportedNetwork]);

  const renderDomainByTab = useCallback(() => {
    switch (tab) {
      case "term_of_service": {
        return <CustomerServiceTermOfService />;
      }
      case "privacy_policy": {
        return <CustomerServicePrivacyPolice />;
      }
      case "faq": {
        return <CustomerServiceFAQ />;
      }
      case "qa": {
        return bAuthenticated ? <CustomerServiceQA /> : <></>;
      }
      default:
        return <CustomerServiceNotifications />;
    }
  }, [bAuthenticated, tab]);

  useEffect(() => {
    dispatch(
      customerServiceAction.setActivityFilter({
        ...myActivitiesFilter,
        to: "",
        from: "",
      }),
    );
    dispatch(
      customerServiceAction.handleProfileChangeFilter({
        ...filters,
        take: 10,
        page: 1,
      }),
    );
    dispatch(customerServiceAction.setActiveTabQA(!qaId ? "submit" : "previous"));
    dispatch(
      customerServiceAction.handleResetState({
        ...dataResource,
        data: [],
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, tab]);

  useEffect(() => {
    if (idItemDetail) return;
    dispatch(customerServiceAction.resetNotificationDetail(null));
  }, [dispatch, idItemDetail]);

  useEffect(() => {
    if (tab) {
      const pathRoute = router.asPath.replace("/help/", "/help");
      dispatch(customerServiceAction.handleSelectTab(pathRoute || ""));
    }
  }, [dispatch]);

  return (
    <div className={cn("lg:h-full flex flex-col", className)}>
      <div
        className={cn(
          "text-black/50 dark:text-white/50 bg-white dark:bg-[#232323] lg:!bg-transparent",
          "hidden lg:flex flex-row gap-8 items-center border-b-[1px] dark:border-white/10 border-black/6",
          "w-full lg:w-auto select-none mb-9",
        )}
      >
        {tabOptionsDesktop.map((item, index) => renderTabs(item, index))}
      </div>
      <SelectBox
        onChange={(value) => handleSelectTab(value as TCustomerServiceTabSelected)}
        defaultValue={tabSelected}
        options={tabOptionsMobile}
        customClassName="mb-5 lg:hidden"
      />
      <div className="w-full lg:h-full flex flex-col">
        {renderAlerts()}
        {renderDomainByTab()}
      </div>
    </div>
  );
};

export default MyCostumerService;
