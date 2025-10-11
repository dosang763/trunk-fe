"use client";

import AppInput from "@/components/base/AppInput";
import AppInputTextArea from "@/components/base/AppInput/AppInputTextArea";
import AppSelectBox from "@/components/base/AppSelectBox";
import AppUploadFileSection, {
  TFilePitch,
} from "@/components/common/upload-file/AppUploadFileSection";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { schema } from "./helper";
import useFaq from "@/stores/faq/useFaq";
import { useCallback, useEffect } from "react";
import {
  FormQuestionAnswer,
  FormQuestionAnswerParams,
} from "@/stores/question-answer/QuestionAnswerService.type";
import useQuestionAnswer from "@/stores/question-answer/useQuestionAnswer";
import AppButtonLoading from "@/components/base/AppButton/AppButtonLoading";
import { toastError, toastSuccess } from "@/components/base/Toast";
import { useTranslations } from "next-intl";
import { useAppSelector } from "@/stores/hook";

const SubmitForm = () => {
  const { categoryList, fetchCategoryList } = useFaq();
  const { isAuth } = useAppSelector((state) => state.auth);
  const { isLoading, createQA } = useQuestionAnswer();
  const t = useTranslations("common");
  const { control, reset, handleSubmit } = useForm<FormQuestionAnswer>({
    defaultValues: {
      // customerServiceCategoryId: undefined,
      title: "",
      description: "",
      files: [],
    },
    resolver: yupResolver(schema()),
  });

  const onHandleSubmit = useCallback(
    async (data: FormQuestionAnswer) => {
      const body: FormQuestionAnswerParams = {
        ...data,
        files: data.files.filter((i) => i.isSuccess).map((i) => i.url),
      };
      const isSuccess = await createQA(body);
      if (isSuccess) {
        reset();
        toastSuccess(t("qa.question-success"));
      } else {
        toastError(t("qa.question-error"));
      }
    },
    [createQA, reset]
  );

  useEffect(() => {
    if (isAuth) fetchCategoryList();
  }, [fetchCategoryList, isAuth]);
  return (
    <>
      <form onSubmit={handleSubmit(onHandleSubmit)}>
        <div className="max-w-full lg:max-w-2/3 flex flex-col gap-[30px]">
          {/* <Controller
            name="customerServiceCategoryId"
            control={control}
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <AppSelectBox
                label={t("qa.question")}
                options={categoryList.map((i) => ({
                  value: i.id,
                  label: i.title,
                }))}
                className="w-full"
                placeHolder={t("qa.select-category")}
                error={error?.message}
                value={value}
                onChange={onChange}
                customOpacityQA="opacity-10"
              />
            )}
          /> */}
          <Controller
            name="title"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <AppInput
                label={t("qa.subject")}
                required
                variant="outlinedQA"
                placeholder={t("qa.please-enter-a-title")}
                className="w-full"
                classNameInput="py-3 leading-6"
                {...field}
                error={error?.message}
                value={field.value?.toString() || ""}
              />
            )}
          />
          <Controller
            name="description"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <AppInputTextArea
                label={t("qa.description")}
                required
                placeholder={t("qa.please-enter-your-question")}
                hintMessage={t("qa.hint-message")}
                {...field}
                error={error?.message}
                value={field.value?.toString() || ""}
              />
            )}
          />
          <Controller
            name="files"
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <AppUploadFileSection
                id="banner-upload"
                label={t("qa.attachments-optional")}
                value={value as TFilePitch[]}
                onChange={(urls) => onChange(urls)}
                error={error?.message}
              />
            )}
          />
          <AppButtonLoading
            loading={isLoading}
            type="submit"
            className=""
          >
            {t("button.submit")}
          </AppButtonLoading>
        </div>
      </form>
    </>
  );
};

export default SubmitForm;
