import ChevronDown24Icon from "@/public/icons/chevron-down24.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import classNames from "classnames";
import { useState } from "react";
import AppToggle from "@/components/base/AppToggle";
import useCookieSettings from "@/stores/cookie-settings/useCookieSettings";
import useModal from "@/hooks/useModal";

export interface ICookieSettingsModalProps {
  container: HTMLElement;
}

const CookieSettingsModal = ({ container }: ICookieSettingsModalProps) => {
  const { shift } = useModal();
  const {
    isAnalyticalCookies,
    isFunctionalCookies,
    setIsAnalyticalCookies,
    setIsFunctionalCookies,
  } = useCookieSettings();
  const [itemExpan, setItemExpan] = useState<number[]>([1]);

  const [contentRef1, setContentRef1] = useState<HTMLDivElement | null>(null);
  const [contentRef2, setContentRef2] = useState<HTMLDivElement | null>(null);
  const [contentRef3, setContentRef3] = useState<HTMLDivElement | null>(null);

  const [analyticalChecked, setAnalyticalChecked] =
    useState(isAnalyticalCookies);
  const [functionalChecked, setFunctionalChecked] =
    useState(isFunctionalCookies);

  const handleExpan = (id: number) => {
    setItemExpan((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };
  const onHandleSubmit = () => {
    setIsAnalyticalCookies(analyticalChecked);
    setIsFunctionalCookies(functionalChecked);
    shift();
  };
  return (
    <AppModal
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex flex-col text-center w-full">
        <h2 className="leading-[130%] font-bold dark:text-white">
          Cookie Settings
        </h2>
        <div className="flex flex-col items-start gap-2.5 mt-[15px]">
          <div className="w-full py-2.5 border-b border-secondary/18">
            <button
              onClick={() => handleExpan(1)}
              className="w-full flex justify-between items-center cursor-pointer"
            >
              <div className="flex flex-row items-center gap-[30px]">
                <span className="flex flex-row items-center gap-[5px]">
                  <ChevronDown24Icon
                    className={classNames(
                      "transition-transform duration-300 rotate-0",
                      `${itemExpan.includes(1) ? "rotate-180" : ""}`
                    )}
                  />
                  <span className="font-medium text-base text-primary2">
                    Necessary Cookies
                  </span>
                </span>
              </div>
              <span className="text-primary font-bold text-sm">
                Always Active
              </span>
            </button>
            <div
              id="content-1"
              ref={setContentRef1}
              style={{
                maxHeight:
                  itemExpan.includes(1) && contentRef1
                    ? `${contentRef1?.scrollHeight}px`
                    : "0px",
              }}
              className={classNames(
                "overflow-hidden transition-all duration-300 ease-in-out"
              )}
            >
              <div className="text-tiny  leading-[130%] text-left font-medium text-secondary/60 whitespace-pre-line mt-[5px]">
                Necessary cookies are required to operate our site or allow you
                to access the content and services requested. This type of
                cookie cannot be disabled, as this would compromise the
                functioning of our site or the use of its contents and services.
                If you do not wish to install this type of cookie on your
                device, you are advised not to use our site.
              </div>
            </div>
          </div>
          <div className="w-full py-2.5 border-b border-secondary/18">
            <button
              onClick={() => handleExpan(2)}
              className="w-full flex justify-between items-center cursor-pointer"
            >
              <div className="flex flex-row items-center gap-[30px]">
                <span className="flex flex-row items-center gap-[5px]">
                  <ChevronDown24Icon
                    className={classNames(
                      "transition-transform duration-300 rotate-0",
                      `${itemExpan.includes(2) ? "rotate-180" : ""}`
                    )}
                  />
                  <span className="font-medium text-base text-primary2">
                    Analytical cookies
                  </span>
                </span>
              </div>
              <AppToggle
                className="ml-auto"
                checked={analyticalChecked}
                onHandleChange={setAnalyticalChecked}
              />
            </button>
            <div
              id="content-1"
              ref={setContentRef2}
              style={{
                maxHeight: itemExpan.includes(2)
                  ? `${contentRef2?.scrollHeight}px`
                  : "0px",
              }}
              className={classNames(
                "overflow-hidden transition-all duration-300 ease-in-out"
              )}
            >
              <div className="text-tiny  leading-[130%] text-left font-medium text-secondary/60 whitespace-pre-line mt-[5px]">
                Analytical cookies are used to understand how visitors interact
                with the website. These cookies help provide information on
                metrics the number of visitors, bounce rate, traffic, source,
                etc.
              </div>
            </div>
          </div>
          <div className="w-full py-2.5 border-b border-secondary/18">
            <button
              onClick={() => handleExpan(3)}
              className="w-full flex justify-between items-center cursor-pointer"
            >
              <div className="flex flex-row items-center gap-[30px]">
                <span className="flex flex-row items-center gap-[5px]">
                  <ChevronDown24Icon
                    className={classNames(
                      "transition-transform duration-300 rotate-0",
                      `${itemExpan.includes(3) ? "rotate-180" : ""}`
                    )}
                  />
                  <span className="font-medium text-base text-primary2">
                    Functional cookies
                  </span>
                </span>
              </div>
              <AppToggle
                className="ml-auto"
                checked={functionalChecked}
                onHandleChange={setFunctionalChecked}
              />
            </button>
            <div
              id="content-1"
              ref={setContentRef3}
              style={{
                maxHeight: itemExpan.includes(3)
                  ? `${contentRef3?.scrollHeight}px`
                  : "0px",
              }}
              className={classNames(
                "overflow-hidden transition-all duration-300 ease-in-out"
              )}
            >
              <div className="text-tiny  leading-[130%] text-left font-medium text-secondary/60 whitespace-pre-line mt-[5px]">
                Functional cookies help to perform certain functionalities like
                sharing the content of the website on social media platforms,
                collect feedback, and other third-party features.
              </div>
            </div>
          </div>
        </div>
      </div>
      <AppButton
        variant="contained"
        color="primary"
        size="m"
        className="mx-auto w-full mt-14"
        onClick={onHandleSubmit}
      >
        Confirm My Choices
      </AppButton>
    </AppModal>
  );
};

export default CookieSettingsModal;
