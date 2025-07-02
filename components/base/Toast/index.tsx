// import CheckCircleOutlinedIcon from "@/assets/icons/CheckCircleOutlined.svg";
// import ErrorOutlineIcon from "@/assets/icons/ErrorOutline.svg";

import { toast } from "react-toastify";
import CustomNotification from "./CustomNotification";

export const toastError = (messages: string, title: string = "Error") => {
  return toast.error(CustomNotification, {
    data: {
      title: title,
      content: messages,
    },
    theme: "colored",
    style: {
      backgroundColor: "#EB5146",
      fontWeight: "600",
      fontSize: "16px",
      minWidth: "320px",
    },
    toastId: title + messages,
    // icon: <ErrorOutlineIcon />,
    className: "items-start! bg-error! rounded-2xl! p-4!",
  });
};

export const toastSuccess = (messages: string, title: string = "Success") => {
  return toast.success(CustomNotification, {
    data: {
      title: title,
      content: messages,
    },
    theme: "colored",
    style: {
      backgroundColor: "#13C05D",
      fontWeight: "600",
      fontSize: "16px",
      minWidth: "320px",
    },
    toastId: title + messages,
    // icon: <CheckCircleOutlinedIcon />,
    className: "items-start! bg-success! rounded-2xl! p-4!",
  });
};
