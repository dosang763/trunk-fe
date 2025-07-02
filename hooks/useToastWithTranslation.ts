import { safeTranslate } from "../utils/helper";
import { toastError, toastSuccess } from "../components/base/Toast";
import { useTranslations } from "next-intl";

export const useToastWithTranslation = () => {
  const t = useTranslations();

  return {
    toastSuccess: (
      msgKey: string,
      titleKey: string = "common.title_toast_success"
    ) => toastSuccess(safeTranslate(t, msgKey), safeTranslate(t, titleKey)),
    toastError: (
      msgKey: string,
      titleKey: string = "common.title_toast_error"
    ) => toastError(safeTranslate(t, msgKey), safeTranslate(t, titleKey)),
  };
};
