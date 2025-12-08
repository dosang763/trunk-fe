"use client";

import AppInput from "@/components/base/AppInput";
import SectionGrid from "../components/SectionGrid";
import AppButton from "@/components/base/AppButton";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./helper";
import useManageAccount from "../hooks/useManageAccount";
import { toastError, toastSuccess } from "@/components/base/Toast";
import { useTranslations } from "next-intl";

interface FormDataPassword {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const ChangePassword = () => {
  const { onHandleSubmit } = useManageAccount();
  const {
    formState: { errors },
    reset,
    handleSubmit,
    register,
  } = useForm<FormDataPassword>({
    resolver: yupResolver(schema),
    reValidateMode: "onChange",
  });
  const t = useTranslations("common");
  const submit = (data: FormDataPassword) => {
    onHandleSubmit({
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    })
      .then(() => {
        reset();
        toastSuccess(t("manage-account.toast-change-password-success"));
      })
      .catch((error) => {
        const message =
          error?.response?.data?.message ||
          t("manage-account.toast-change-password-error");
        toastError(message);
      });
  };
  return (
    <SectionGrid title={t("manage-account.change-password")}>
      <form onSubmit={handleSubmit(submit)}>
        <div className="flex flex-col gap-2.5 flex-1">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium w-[200px] dark:text-white">
              {t("manage-account.current-password")}
            </div>
            <AppInput
              variant="outlined"
              placeholder={t("manage-account.current-password")}
              classNameRoot="max-w-[400px] w-full"
              classNameInput="dark:text-white dark:bg-primary2"
              {...register("oldPassword")}
              error={errors.oldPassword?.message}
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium w-[200px] dark:text-white">
              {t("manage-account.new-password")}
            </div>
            <AppInput
              variant="outlined"
              placeholder={t("manage-account.new-password")}
              classNameRoot="max-w-[400px] w-full"
              classNameInput="dark:text-white dark:bg-primary2"
              {...register("newPassword")}
              error={errors.newPassword?.message}
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium w-[200px] dark:text-white">
              {t("manage-account.confirm-password")}
            </div>
            <AppInput
              variant="outlined"
              placeholder={t("manage-account.confirm-password")}
              classNameRoot="max-w-[400px] w-full"
              classNameInput="dark:text-white dark:bg-primary2"
              {...register("confirmPassword")}
              error={errors.confirmPassword?.message}
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium min-w-[200px] w-[200px]"></div>
            <AppButton className="max-w-[400px] w-full" type="submit">
              {t("manage-account.update-password")}
            </AppButton>
          </div>
        </div>
      </form>
    </SectionGrid>
  );
};

export default ChangePassword;
