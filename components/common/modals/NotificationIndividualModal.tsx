import CloseIcon from "@/public/icons/close.svg";

import AppModal from "@/components/base/AppModal";
import useModal from "@/hooks/useModal";
import { BaseHTMLAttributes } from "react";
import { formatDate } from "@/utils/formatDate";

export type TNotificationIndividualState = {
  title: string;
  description: string;
  createdAt: string;
  publishDate: string;
};
export interface INotificationIndividualProps
  extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: TNotificationIndividualState;
}

const NotificationIndividualModal = ({
  container,
  propsState: data,
}: INotificationIndividualProps) => {
  const { shift } = useModal();

  return (
    <AppModal
      bCloseBtn={false}
      container={container}
      className="!p-0 !w-full max-w-[700px] lg:w-[700px] max-h-[unset] overflow-hidden"
    >
      <div className="w-full">
        <div className="flex justify-between items-center py-[10px] pl-[30px] lg:pl-[50px] pr-[20px] lg:pr-[30px] bg-[#EE312F]">
          <div className="text-[12px] leading-[12px] font-semibold text-white">
            Notifications
          </div>
          <div onClick={shift}>
            <CloseIcon className="w-[15px] h-[15px] fill-white" />
          </div>
        </div>
        <div className="px-[30px] pr-[18px] py-[10px] my-[10px] lg:px-[50px] lg:pr-[38px] lg:my-[20px] lg:py-[20px] overflow-y-auto scrollbar-thin-rounded dark:scrollbar-thin-rounded-dark max-h-[521px] dark:bg-[#232323] mr-[12px]">
          <div className="text-[#000000] dark:text-[#ffffff] font-bold text-[25px] mb-[10px] leading-[32.5px]">
            {data.title}
          </div>
          <div className="text-[#000000]/[50%] dark:text-[#ffffff]/[40%] font-normal text-[12px] leading-[12px] mb-[20px] lg:mb-[30px]">
            {data.createdAt &&
              formatDate(data.publishDate, "MMM DD, YYYY, HH:mm")}
          </div>
          <div
            className="text-[#000000] font-normal text-[16px] leading-[21px] dark:text-[#FFFFFFE5] ck-content"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />
        </div>
      </div>
    </AppModal>
  );
};

export default NotificationIndividualModal;
