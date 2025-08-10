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

const SubmitForm = () => {
  const { categoryList, fetchCategoryList } = useFaq();
  const { isLoading, createQA } = useQuestionAnswer();
  const { control, reset, handleSubmit } = useForm<FormQuestionAnswer>({
    defaultValues: {
      customerServiceCategoryId: undefined,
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
        toastSuccess("Question created successfully!");
      } else {
        toastError("Failed to create the question. Please try again later.");
      }
    },
    [createQA, reset]
  );

  useEffect(() => {
    fetchCategoryList();
  }, [fetchCategoryList]);
  return (
    <>
      <form onSubmit={handleSubmit(onHandleSubmit)}>
        <div className="max-w-full lg:max-w-2/3 flex flex-col gap-[30px]">
          <Controller
            name="customerServiceCategoryId"
            control={control}
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <AppSelectBox
                label="How can we help?"
                options={categoryList.map((i) => ({
                  value: i.id,
                  label: i.title,
                }))}
                className="w-full"
                error={error?.message}
                value={value}
                onChange={onChange}
              />
            )}
          />
          <Controller
            name="title"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <AppInput
                label="Subject"
                required
                variant="outlined"
                placeholder="Please enter a title"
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
                label="Please enter your question"
                required
                placeholder="Please enter your question"
                hintMessage="In order to best help, please enter as many details as you can. This should include troubleshooting steps you've already taken, as well as screenshots of any error messages."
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
                label="Attachments (optional)"
                value={value as TFilePitch[]}
                onChange={(urls) => onChange(urls)}
                error={error?.message}
              />
            )}
          />
          <AppButtonLoading loading={isLoading} type="submit">
            Submit
          </AppButtonLoading>
        </div>
      </form>
    </>
  );
};

export default SubmitForm;
