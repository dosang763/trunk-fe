import { LOCAL_STORAGE_KEYS } from "@/app/classes/Storage";
import { TSystemSettingData } from "@/app/classes/System";
import Modal from "@/app/components/bases/Modal";
import LoadingIcon from "@/app/components/icons/LoadingIcon";
import { accessLogin } from "@/app/constants/key";
import { modalSliceActions } from "@/app/features/modal/modal";
import { useAppDispatch, useAppSelector } from "@/app/hooks/common";
// import systemApi from "@/app/services/query/endpoints/system";
import Image from "next/image";
import { BaseHTMLAttributes, useEffect, useState } from "react";
import LoginForm from "../LoginForm";
import settingAPI from "@/app/services/query/endpoints/setting";
import { SettingGroup } from "@/app/classes/API-enum";

export interface ILoginModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}


const LoginModal = ({ container }: ILoginModalProps) => {
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const authState = useAppSelector((state) => state.auth);
  const [isLoading, setLoading] = useState(true);
  const { sanction } = useAppSelector((state) => state.accessibility);
  const dispatch = useAppDispatch();
  // const [getSystemSettingData] = systemApi.useLazyGetSystemSettingDataQuery();
  const [getImageAccessPageSetting] = settingAPI.useLazyGetSettingUserQuery();
  const [accessPage, setAccessPage] = useState<TSystemSettingData>({
    accessPage: 1,
    imageAccessPageOff: null,
  });

  useEffect(() => {
    if (authState.isAuth) {
      setAuthenticated(true);
      dispatch(modalSliceActions.clearAll());
      return;
    }
    if (window.localStorage.getItem(LOCAL_STORAGE_KEYS.isAuth)) {
      setAuthenticated(true);
      dispatch(modalSliceActions.clearAll());
      return;
    }
    if (window.localStorage.getItem(LOCAL_STORAGE_KEYS.message)) {
      setAuthenticated(false);
      return;
    }
    setAuthenticated(false);
  }, [authState, dispatch]);

  useEffect(() => {
    (async () => {
      const keyAllowAccessLogin = localStorage.getItem(LOCAL_STORAGE_KEYS.keyAllowAccessLogin);
      if (!keyAllowAccessLogin || JSON.parse(keyAllowAccessLogin) !== accessLogin) {
        const res = await getImageAccessPageSetting(SettingGroup.IMAGE_ACCESS_PAGE);
        if (!res.data) return;
        setAccessPage({
          accessPage: res.isSuccess ? 1 : 0,
          imageAccessPageOff: res.originalArgs ? res.originalArgs : null,
        });
        // const res = await getSystemSettingData(undefined);
        // if (!res.data) return;
        // setAccessPage(res?.data?.data);
      } else {
        setAccessPage({
          accessPage: 1,
          imageAccessPageOff: null,
        });
      }
      setLoading(false);
    })();
  }, [getImageAccessPageSetting]);

  useEffect(() => {
    if (sanction) {
      const message = localStorage.getItem(LOCAL_STORAGE_KEYS.message);
      dispatch(
        modalSliceActions.addToQueueAtBegin({
          type: "popup/reasons-ban",
          propsState: {
            reasons: message,
          },
        }),
      );
    }
  }, [sanction, dispatch]);


  return !authenticated ? (
    <Modal container={container} className="w-[960px] !p-0">
      <div className="flex w-full items-stretch">
        <div
          className="w-[350px] bg-cover bg-no-repeat bg-center font-rock hidden lg:flex"
          style={{
            backgroundImage: `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/bg-login-v2.png)`,
          }}
        />
        {isLoading ? (
          <div className="flex flex-1 items-center justify-center min-h-[716px] max-h-[calc(100vh-200px)]">
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              <LoadingIcon className="fill-icon-dark animate-spin" />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex-col justify-center items-center grow shrink bg-[#F8F8F8] dark:bg-[#0f0f0f] min-h-[716px]">
            {Number(accessPage.accessPage) ? (
              <LoginForm />
            ) : (
              <Image
                width="540px"
                height="600px"
                src={String(accessPage.imageAccessPageOff)}
                alt=""
              />
            )}
          </div>
        )}
      </div>

    </Modal>
  ) : null;
};

export default LoginModal;
