import { SettingGroup } from "@/app/classes/API-enum";
import { LOCAL_STORAGE_KEYS } from "@/app/classes/Storage";
import { TSystemSettingData } from "@/app/classes/System";
import Modal from "@/app/components/bases/Modal";
import LoadingIcon from "@/app/components/icons/LoadingIcon";
import { accessLogin } from "@/app/constants/key";
import { modalSliceActions } from "@/app/features/modal/modal";
import { useAppDispatch, useAppSelector } from "@/app/hooks/common";
import settingAPI from "@/app/services/query/endpoints/setting";
import classNames from "classnames";
import Image from "next/image";
import { BaseHTMLAttributes, useEffect, useState } from "react";
import ForgotPassword from "../ForgotPassword";
import ResendPassword from "../ResendPassword";

export interface IForgotPasswordModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const ForgotPasswordModal = ({ container }: IForgotPasswordModalProps) => {
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [step, setStep] = useState<number>(0);
  const [email, setEmail] = useState<string>("");
  const authState = useAppSelector((state) => state.auth);
  const [isLoading, setLoading] = useState(true);
  const { sanction } = useAppSelector((state) => state.accessibility);
  const dispatch = useAppDispatch();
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
        })
      );
    }
  }, [sanction, dispatch]);

  return !authenticated ? (
    <Modal
      container={container}
      className={classNames(
        "!p-0",
        "mx-0 lg:mx-6",
        "w-full lg:w-[800px]",
        "h-[calc(100vh-60px)] max-h-[calc(100vh-60px)]",
        "lg:max-h-[80vh] lg:h-[auto]",
        "absolute lg:relative",
        "top-[30px] lg:top-0",
        "left-0 lg:left-0",
        "rounded-none lg:rounded-[20px]"
      )}
    >
      <div className="flex w-full items-stretch">
        <div
          className="w-[350px] bg-cover bg-no-repeat bg-center font-rock hidden lg:flex"
          style={{
            backgroundImage: "url(/images/login-img.png)",
          }}
        >
          <div className="font-rocksalt top-[24px] left-[38px] absolute text-[30px] text-Label-Primary">
            Welcome!
          </div>
        </div>
        {isLoading ? (
          <div className="flex flex-1 items-center justify-center min-h-[550px] max-h-[calc(100vh-200px)]">
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              <LoadingIcon className="fill-icon-dark animate-spin" />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex-col justify-center items-center grow shrink min-h-[550px]">
            {Number(accessPage.accessPage) ? (
              step === 0 ? (
                <ForgotPassword setStep={setStep} setEmail={setEmail} />
              ) : (
                <ResendPassword />
              )
            ) : (
              <Image
                width="450px"
                height="550px"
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

export default ForgotPasswordModal;
