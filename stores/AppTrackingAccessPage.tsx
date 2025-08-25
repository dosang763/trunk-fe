"use client";
import { useEffect } from "react";
import { AuthService } from "./auth/AuthService";

const AppTrackingAccessPage = () => {
  useEffect(() => {
    const tracking = async () => {
      await AuthService.trackingAccessPage({
        language: "EN",
      });
    };
    tracking();
  }, []);

  return <></>;
};

export default AppTrackingAccessPage;
