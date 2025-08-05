"use client";

import AppInput from "@/components/base/AppInput";
import SectionGrid from "../components/SectionGrid";
import AppButton from "@/components/base/AppButton";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./helper";
import useManageAccount from "../hooks/useManageAccount";
import { toastError, toastSuccess } from "@/components/base/Toast";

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

  const submit = (data: FormDataPassword) => {
    onHandleSubmit({
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    })
      .then(() => {
        reset();
        toastSuccess("Change password successfully");
      })
      .catch(() => {
        toastError("Password is incorrect");
      });
  };
  return (
    <SectionGrid title="Change Password">
      <form onSubmit={handleSubmit(submit)}>
        <div className="flex flex-col gap-2.5 flex-1">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium w-[200px] dark:text-white">
              Current Password
            </div>
            <AppInput
              variant="outlined"
              placeholder="Current Password"
              classNameRoot="max-w-[400px] w-full"
              classNameInput="dark:text-white dark:bg-primary2"
              {...register("oldPassword")}
              error={errors.oldPassword?.message}
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium w-[200px] dark:text-white">
              New Password
            </div>
            <AppInput
              variant="outlined"
              placeholder="New Password"
              classNameRoot="max-w-[400px] w-full"
              classNameInput="dark:text-white dark:bg-primary2"
              {...register("newPassword")}
              error={errors.newPassword?.message}
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium w-[200px] dark:text-white">
              Confirm Password
            </div>
            <AppInput
              variant="outlined"
              placeholder="Confirm Password"
              classNameRoot="max-w-[400px] w-full"
              classNameInput="dark:text-white dark:bg-primary2"
              {...register("confirmPassword")}
              error={errors.confirmPassword?.message}
            />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="text-base text-primary2 font-medium min-w-[200px] w-[200px]"></div>
            <AppButton className="max-w-[400px] w-full" type="submit">
              Update Password
            </AppButton>
          </div>
        </div>
      </form>
    </SectionGrid>
  );
};

export default ChangePassword;
