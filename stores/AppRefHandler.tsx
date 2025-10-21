"use client";

import { KEY_STORAGE } from "@/constants/const";
import { getCookieFromClient, setCookieToClient } from "@/stores/actions";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";

const AppRefHandler: React.FC = () => {
  const searchParams = useSearchParams();

  const handleRef = useCallback(async () => {
    const ref = searchParams.get("ref");
    const defaultRef = "default_ref";

    const currentLocalRef =
      typeof window !== "undefined" ? localStorage.getItem("ref") : null;

    let currentServerRef = "";
    try {
      const serverRef = getCookieFromClient(KEY_STORAGE.REF);
      currentServerRef = serverRef || "";
    } catch (error) {
      console.log("Failed to get server cookie:", error);
    }

    let refToSet;

    if (ref) {
      // If there is a ref on the URL, always use it (highest priority)
      refToSet = ref;
    } else if (currentLocalRef && currentLocalRef !== "default_ref") {
      // If no URL ref but localStorage has a valid ref, use it
      refToSet = currentLocalRef;
    } else if (currentServerRef && currentServerRef !== "default_ref") {
      // If no localStorage ref but server cookie has a valid ref, use it
      refToSet = currentServerRef;
    } else {
      // If neither exists, use default
      refToSet = defaultRef;
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("ref", refToSet);
      setCookieToClient(KEY_STORAGE.REF, refToSet);
    }
    // Then update server cookies
  }, [searchParams]);

  useEffect(() => {
    handleRef();
  }, [handleRef]);

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref && typeof window !== "undefined") {
      localStorage.setItem("ref", ref);
    }
  }, [searchParams]);

  return null; // This component doesn't render anything
};

export default AppRefHandler;
