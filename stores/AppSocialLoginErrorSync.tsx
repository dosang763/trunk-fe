"use client";

import React, { useEffect } from "react";
import { useAppDispatch } from "./hook";
import { syncSocialLoginErrorFromStorage } from "./auth/socialService";

const AppSocialLoginErrorSync: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(syncSocialLoginErrorFromStorage());
    const handler = () => dispatch(syncSocialLoginErrorFromStorage());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [dispatch]);

  return null;
};

export default AppSocialLoginErrorSync;
