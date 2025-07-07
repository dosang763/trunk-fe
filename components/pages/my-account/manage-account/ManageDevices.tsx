"use client";

import ComputerIcon from "@/public/icons/computer.svg";
import Iphone01Icon from "@/public/icons/iphone-01.svg";

import SectionGrid from "../components/SectionGrid";
import AppPagination from "@/components/common/AppPagination";

const ManageDevices = () => {
  return (
    <SectionGrid title="Manage Devices">
      <div className="flex flex-col gap-5 w-full">
        <div className="flex flex-col gap-[5px]">
          <div className="text-base font-medium text-primary2">
            2 Signed in Devices
          </div>
          <div className="text-tiny leading-[130%] text-secondary/60 font-medium">
            All of your active sessions are listed below. End any sessions you
            don’t recognize or trust.
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <DeviceItem />
          <DeviceItem />
        </div>
        <AppPagination className="mx-auto" />
      </div>
    </SectionGrid>
  );
};

export default ManageDevices;

const DeviceItem = () => {
  const isCurrent = false;

  const renderDevice = () => {
    return isCurrent ? (
      <div className="text-sm font-bold text-primary2">Current</div>
    ) : (
      <div className="text-sm font-bold text-primary">Log out</div>
    );
  };
  return (
    <div className="flex flex-row justify-between items-center gap-2.5 px-5 py-4 border border-secondary/18 rounded-lg">
      <div className="flex flex-row items-center gap-2.5">
        <ComputerIcon />
        <div className="flex flex-col">
          <div className="text-sm font-bold text-primary2">Android</div>
          <div className="text-sm leading-5 text-secondary/60">
            Samsung Browser
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="text-sm leading-5 text-primary2">
          Seoul, South Korea
        </div>
        <div className="text-sm leading-5 text-secondary/60">
          118.235.12.101
        </div>
      </div>
      <div className="text-sm leading-5 text-primary2">
        Aug 8, 2024 10:27 PM
      </div>
      {renderDevice()}
    </div>
  );
};
