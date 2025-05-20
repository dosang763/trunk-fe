import { BaseHTMLAttributes, useCallback, useContext } from "react";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import useCopyClipboard from "../../hooks/useCopyToClipboard";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Tooltip from "../bases/Tooltip";
import ArrowSliderIcon from "../icons/ArrowSliderIcon";
import { FacebookIconV2 } from "../icons/FacebookIconV2";
import { LinkedinIconV2 } from "../icons/LinkedinIconV2";
import MessengerIcon from "../icons/MessengerIcon";
import SnapChatIcon from "../icons/SnapChatIcon";
import { SnsMailIcon } from "../icons/SnsMailIcon";
import { TwitterIconV2 } from "../icons/TwitterIconV2";
import WhatsAppIcon from "../icons/WhatsAppIcon";

export interface IShareLinkModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    linkUrl: string;
  };
}

const ShareLinkModal = ({ container, propsState }: IShareLinkModalProps) => {
  const { lang } = useContext(AppContext).state;
  const [isCopy, staticCopy] = useCopyClipboard();
  const dispatch = useAppDispatch();

  const arrShareLink = [
    {
      label: "Share on Snapchat",
      icon: <SnapChatIcon className="w-[30px] h-[30px]" />,
      color: "#FFFC00",
      url: "https://www.snapchat.com/scan?attachmentUrl=",
    },
    {
      label: "Share on Facebook",
      icon: <FacebookIconV2 className="w-[21px] h-[18px] fill-white" />,
      color: "#1877F2",
      url: "https://www.facebook.com/sharer.php?u=",
    },
    {
      label: "Share on LinkedIn",
      icon: <LinkedinIconV2 className="w-[15px] h-[15px] fill-white" />,
      color: "#0A66C2",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
    },
    {
      label: "Share on X (Twitter)",
      icon: <TwitterIconV2 className="w-[18px] h-[15px] fill-white" />,
      color: "#1DA1F2",
      url: "https://twitter.com/intent/tweet?text=Twitter  - ",
    },
    {
      label: "Share via WhatsApp",
      icon: <WhatsAppIcon className="w-[30px] h-[30px]" />,
      color: "#00E676",
      url: "https://wa.me/?text=Twitter  - ",
    },
    {
      label: "Share via Messenger",
      icon: <MessengerIcon className="w-[30px] h-[30px]" />,
      color: "#C2C2C2",
      url: "https://www.messenger.com/new",
      removeCopyLink: true,
    },
    {
      label: "Share via E-mail",
      icon: <SnsMailIcon className="w-[20px] h-[14px] fill-white" />,
      color: "#747474",
      url: "mailto:?subject= Check out this Linktree! &body= Twitter  - ",
    },
  ];

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  return (
    <Modal
      container={container}
      bBlockClickBGCloseModal={true}
      bCloseBtn={false}
      className="lg:w-[600px] w-full p-[25px] lg:h-fit overflow-y-auto overflow-x-hidden lg:overflow-y-hidden"
    >
      <div className="text-[25px] leading-[25px] mx-auto font-[600] dark:text-white">
        {lang["modal/share-link"]}
      </div>
      <div className="mt-[25px] flex flex-col gap-[25px] w-full">
        {arrShareLink.map((ele) => (
          <a
            target="_blank"
            rel="noreferrer"
            href={`${ele.url}${!ele.removeCopyLink ? propsState?.linkUrl : ""}`}
            key={ele.label}
          >
            <div className="flex justify-between items-center w-full">
              <div className="flex gap-[15px] items-center">
                <div
                  style={{
                    backgroundColor: ele.color,
                  }}
                  className="w-[30px] h-[30px] rounded-[5px] flex justify-center items-center"
                >
                  {ele.icon}
                </div>
                <div className="text-[16px] leading-[16px] dark:text-white">{ele.label}</div>
              </div>
              <ArrowSliderIcon className="w-[6px] h-[12px] fill-black dark:fill-white" />
            </div>
          </a>
        ))}
      </div>
      <div className="mt-[30px] w-full border-[1px] px-[15px] py-[20px] rounded-[10px] border-[#0000001A] bg-white dark:bg-transparent dark:border-[#FFFFFF1A] dark:border-[1px] flex justify-between items-center">
        <div className="text-[16px] leading-[16px] dark:text-white">{propsState?.linkUrl}</div>
        <Tooltip
          message={isCopy ? "Copied!" : "Copy to clipboard"}
          className="whitespace-nowrap"
          positionY="right"
        >
          <div
            className="cursor-pointer text-[16px] leading-[16px] font-bold dark:text-white"
            onClick={() => staticCopy(propsState?.linkUrl || "")}
          >
            {lang["modal/copy"]}
          </div>
        </Tooltip>
      </div>
      <Button
        onClick={handleClosePopup}
        className="contained-default dark:text-white dark:bg-transparent dark:border-[2px] dark:border-[#FFFFFF33] mt-[30px] w-full h-[40px]"
      >
        {lang["button/cancel"]}
      </Button>
    </Modal>
  );
};

export default ShareLinkModal;
