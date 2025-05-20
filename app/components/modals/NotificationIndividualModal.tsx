import moment from "moment";
import React, { BaseHTMLAttributes, useCallback, useContext } from "react";
import { TNotificationIndividual } from "../../classes/Resource";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import Modal from "../bases/Modal";
import CloseIcon from "../icons/CloseIcon";

export interface INotificationIndividualProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: TNotificationIndividual;
}

export default function NotificationIndividualModal({
  container,
  propsState,
}: INotificationIndividualProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  return (
    <Modal
      bCloseBtn={false}
      container={container}
      className="!p-0 !w-full max-w-[700px] lg:w-[700px] max-h-[unset] overflow-hidden"
    >
      <div className="w-full">
        <div className="flex justify-between items-center py-[10px] pl-[30px] lg:pl-[50px] pr-[20px] lg:pr-[30px] bg-[#EE312F]">
          <div className="text-[12px] leading-[12px] font-semibold text-white">
            {lang["modal/notification-individual-title"]}
          </div>
          <div onClick={handleClosePopup}>
            <CloseIcon className="w-[15px] h-[15px] fill-white" />
          </div>
        </div>
        <div className="px-[30px] pr-[18px] py-[10px] my-[10px] lg:px-[50px] lg:pr-[38px] lg:my-[20px] lg:py-[20px] overflow-y-auto scrollbar-thin-rounded dark:scrollbar-thin-rounded-dark max-h-[521px] dark:bg-[#232323] mr-[12px]">
          <div className="text-[#000000] dark:text-[#ffffff] font-bold text-[25px] mb-[10px] leading-[32.5px]">
            {propsState.title}
          </div>
          <div className="text-[#000000]/[50%] dark:text-[#ffffff]/[40%] font-normal text-[12px] leading-[12px] mb-[20px] lg:mb-[30px]">
            {propsState.createdAt && moment(propsState.publishDate).format("MMM DD, YYYY, HH:mm")}
          </div>
          <div
            className="text-[#000000] font-normal text-[16px] leading-[21px] dark:text-[#FFFFFFE5] ck-content"
            dangerouslySetInnerHTML={{ __html: propsState.description }}
          />
        </div>
      </div>
    </Modal>
  );
}
