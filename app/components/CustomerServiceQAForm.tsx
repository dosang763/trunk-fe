import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import SelectBox from "./bases/SelectBox";
import { customerServiceAction } from "../features/profile/customerServiceSlice";
import { Input } from "./bases/Input";
import { TextArea } from "./bases/TextBox";
import UploadInput from "./bases/UploadInput";
import classNames from "classnames";
import { Button } from "./bases/Button";
import SingleUploadImage from "./SingleUploadImage";
import { TDataSubmitQA } from "../classes/Resource";
import resourceApi from "../services/query/endpoints/resource";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { modalSliceActions } from "../features/modal/modal";

export type TFilePitch = {
  file: File;
  url: string;
};

function CustomerServiceQAForm() {
  const { categoryList, dataSubmit } = useAppSelector((state) => state.customerService);
  const [filePitch, setFilePitch] = useState<TFilePitch[]>([]);
  const dispatch = useAppDispatch();
  const [uploadQA] = resourceApi.useLazyUploadQAQuery();
  const [isDirty, setIsDirty] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChangeValue = useCallback(
    (value: string | number | string[], key: keyof TDataSubmitQA) => {
      dispatch(
        customerServiceAction.setDataSubmit({
          ...dataSubmit,
          [key]: value as string,
        }),
      );
    },
    [dataSubmit, dispatch],
  );

  const optionCategoryList: { label: string; value: string }[] = useMemo(() => {
    if (!categoryList.length) return [];
    return categoryList.map((category) => {
      return {
        label: category.title,
        value: String(category.id),
      };
    });
  }, [categoryList]);

  const onUpload = useCallback((listPath: { url: string; file: File }[]) => {
    setIsLoading(false);
    setFilePitch((curr) =>
      curr.map((fw) => {
        const file = listPath.find((file) => file.file === fw.file);
        return file ? { ...fw, url: file.url } : { ...fw };
      }),
    );
  }, []);

  const clean = (obj: TDataSubmitQA) => {
    for (const propName in obj) {
      if (
        obj[propName as keyof typeof obj] === null ||
        obj[propName as keyof typeof obj] === undefined
      ) {
        delete obj[propName as keyof typeof obj];
      }
    }
    return obj;
  };

  const handleSubmit = useCallback(async () => {
    const files: string[] = filePitch.map((file: TFilePitch) => {
      return `${process.env.NEXT_PUBLIC_CLOUDFRONT_URL?.replace("/public", "")}/${file.url}`;
    });

    const dataQA: TDataSubmitQA = {
      ...dataSubmit,
      files: files.length ? files : null,
    };

    const dataPost = clean(dataQA);

    try {
      const res = await uploadQA(dataPost);
      if (res.data?.message === "Success") {
        setFilePitch([]);
        dispatch(
          customerServiceAction.setDataSubmit({
            ...dataSubmit,
            title: "",
            description: "",
            files: [],
          }),
        );
        dispatch(
          toastMessageActions.addToastMessage({
            type: "success",
            title: "Upload successfully.",
            description: "Your questions is noted!",
          }),
        );
      }
    } catch (error) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "danger",
          title: "Upload unsuccessfully.",
          description: "Oops! Something went wrong!",
        }),
      );
      return null;
    }
  }, [dataSubmit, dispatch, filePitch, uploadQA]);

  const onDelete = (url: string) => {
    setFilePitch((curr) => curr.filter((file) => file.url !== url));
  };

  useEffect(() => {
    dispatch(
      customerServiceAction.setDataSubmit({
        ...dataSubmit,
        customerServiceCategoryId: categoryList.length ? categoryList[0]?.id : null,
      }),
    );
  }, [dispatch, categoryList]);

  useEffect(() => {
    if (!isDirty) return;
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/warning-upload-image",
        propsState: {
          setIsDirty,
        },
      }),
    );
  }, [dispatch, isDirty]);

  return (
    <div>
      <div className="pb-[24px]">
        {!!optionCategoryList.length && dataSubmit.customerServiceCategoryId && (
          <>
            <p className="text-[16px] dark:text-[#FFFFFF] font-normal pt-[16px] pb-[8px]">
              How can we help?
            </p>
            <SelectBox
              options={optionCategoryList}
              defaultValue={String(dataSubmit.customerServiceCategoryId)}
              disabled={optionCategoryList.length === 1}
              customClassName="w-full"
              onChange={(value) => handleChangeValue(value, "customerServiceCategoryId")}
            />
          </>
        )}
      </div>

      <div className="pb-[24px]">
        <p className="text-[16px] dark:text-[#FFFFFF] font-normal pb-[8px]">
          Subject <span className="text-[#EE312F]">*</span>
        </p>
        <Input
          className="w-full border-[2px]"
          placeholder="Please enter a title"
          maxLength={255}
          value={dataSubmit.title}
          onChange={(e) => handleChangeValue(e.target.value, "title")}
        />
      </div>

      <p className="text-[16px] dark:text-[#FFFFFF] font-normal pb-[8px]">
        Description <span className="text-[#EE312F]">*</span>
      </p>

      <TextArea
        className={classNames("w-full h-[300px] pb-[8px]")}
        placeholder="Please enter your question"
        value={dataSubmit.description}
        onChange={(e) => handleChangeValue(e.target.value, "description")}
      />

      <p className="text-[14px] font-normal dark:text-[#FFFFFF]/[40%] pb-[24px] text-[#000000]/[40%]">
        In order to best help, please enter as many details as you can. This should include
        troubleshooting steps you&apos;ve already taken, as well as screenshots of any error
        messages.
      </p>

      <p className="text-[16px] dark:text-[#FFFFFF] font-normal pb-[8px]">Attachments(optional)</p>
      <UploadInput
        isLoading={isLoading}
        setFiles={setFilePitch}
        files={filePitch}
        setIsDirty={setIsDirty}
      />

      <SingleUploadImage
        listFile={filePitch}
        onUpload={onUpload}
        onDelete={onDelete}
        updateLoading={(data) => setIsLoading(data)}
      />

      {/* <div className="flex flex-wrap items-center flex-col lg:flex-row gap-[5px] pt-[8px]">
                {filePitch.map((file: TFilePitch, index) => {
                    return (
                        <SingleUploadImage
                            key={index}
                            file={file.file}
                            url={file.url}
                            onUpload={onUpload}
                            onDelete={onDelete}
                            updateLoading={(value) => setIsLoading(value)}
                        />
                    );
                })}
            </div> */}

      <div className="flex justify-center items-center pt-[24px]">
        <Button
          className="px-[44px] py-[9px] h-[40px] 
                        rounded-[10px] text-[16px] 
                        font-semibold btn-primary leading-[22px]"
          disabled={!dataSubmit.description.trim() || !dataSubmit.title.trim() || isLoading}
          onClick={() => handleSubmit()}
        >
          Submit
        </Button>
      </div>
    </div>
  );
}

export default CustomerServiceQAForm;
