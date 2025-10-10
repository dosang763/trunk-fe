"use client";

import CloseIcon from "@/public/icons/close.svg";

import { useCallback, useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { UploadFileService } from "@/services/file/UploadService";
import React from "react";
import { useTranslations } from "next-intl";

export type TFilePitch = {
  file?: File;
  url: string;
  name?: string;
  isSuccess?: boolean;
  isLoading?: boolean;
  fileName?: string;
};
const AppUploadFileSection = ({
  id,
  label,
  error,
  required,
  value,
  onChange,
}: {
  id: string;
  label?: string;
  error?: string;
  required?: boolean;
  value?: TFilePitch[];
  onChange?: (url: TFilePitch[]) => void;
}) => {
  const t = useTranslations("common");
  const [isDragging, setIsDragging] = useState(false);
  const [isUpload, setIsUpload] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [filesPitch, setFilesPitch] = useState<TFilePitch[]>([]);
  const validateImage = useCallback(async (file: File): Promise<File> => {
    return new Promise((resolve, reject) => {
      const validFormats = ["image/jpeg", "image/png", "image/jpg"];
      const validExtensions = ["jpg", "jpeg", "png"];
      const fileExtension = file.name.split(".").pop()?.toLowerCase();
      if (
        !validFormats.includes(file.type) ||
        !fileExtension ||
        !validExtensions.includes(fileExtension)
      ) {
        return reject({
          message: "The image type must be .png or .jpeg or jpg",
        });
      }
      const maxFileSize = 5 * 1024 * 1024;
      const TOLERANCE = 10 * 1024; // 10KB (10 * 1024 bytes)
      if (file.size > maxFileSize + TOLERANCE) {
        return reject({ message: "The image size must be less than 5MB" });
      }
      const imgURL = URL.createObjectURL(file);
      const img = new Image();
      img.src = imgURL;
      img.onload = async () => {
        const width = img.width;
        const height = img.height;
        const minWidth = 300;
        const minHeight = 300;
        if (width < minWidth || height < minHeight) {
          return reject({
            message: "The image type must be 300 * 300 pixels or superior",
          });
        }
        URL.revokeObjectURL(imgURL);
        return resolve(file);
      };
      img.onerror = (error) => {
        return reject({
          message: "Failed to load image: " + JSON.stringify(error),
        });
      };
    });
  }, []);
  const onChangeFile = useCallback(
    async (newFiles: FileList) => {
      try {
        const files = await Promise.all(
          Array.from(newFiles).map(validateImage)
        );
        setFilesPitch((prev) => [
          ...prev,
          ...files.map((file) => ({ file, url: "", name: file.name })),
        ]);
        setImageError(null);
      } catch (error) {
        console.log("Validation error:", error);
        setImageError((error as unknown as { message: string }).message);
      }
      // const validatedFiles: File[] = [];
      // for (const file of Array.from(newFiles)) {
      //   try {
      //     await validateImage(file);
      //     validatedFiles.push(file);
      //     setImageError(null);
      //   } catch (error) {
      //     console.log("Validation error:", error);
      //     setImageError((error as unknown as { message: string }).message);
      //   }
      // }
      // setFilesPitch((prev) => [
      //   ...prev,
      //   ...validatedFiles.map((file) => ({ file, url: "" })),
      // ]);
    },
    [validateImage]
  );
  const onHandleDeleteFile = useCallback((file: TFilePitch) => {
    setFilesPitch((prev) => prev.filter((f) => f.url !== file.url));
  }, []);
  const onUploadCompleted = useCallback(
    (listPath: TFilePitch[]) => {
      debugger;
      const newArr = [...filesPitch].map((fw) => {
        const file = listPath.find((file) => file.file === fw.file);
        return file
          ? {
              ...fw,
              url: file.url,
              isSuccess: file.isSuccess,
              name: file.name,
              file: file.file,
            }
          : { ...fw };
      });
      setFilesPitch(newArr);
      onChange?.(
        newArr.map((file) => ({
          url: file.url,
          name: file.name,
          isSuccess: file.isSuccess,
        }))
      );
    },
    [filesPitch, onChange]
  );
  useEffect(() => {
    setFilesPitch(value || []);
  }, [value]);

  return (
    <div>
      {label && (
        <div className="font-semibold text-btn-sm mb-2 text-primary2 dark:text-primary2">
          {label} {required && <span className="text-error">*</span>}
        </div>
      )}
      <label
        htmlFor={`upload-image-${id}`}
        className="w-full h-full overflow-hidden"
        onClick={(e) => isUpload && e.preventDefault()}
        onDrop={async (event) => {
          event.preventDefault();
          if (isUpload) return;
          const files = event.dataTransfer.files;
          if (files && files.length > 0) {
            onChangeFile(files);
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (isUpload) return;
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          const relatedTarget = event.relatedTarget;
          if (
            relatedTarget instanceof Node &&
            !event.currentTarget.contains(relatedTarget)
          ) {
            setIsDragging(false);
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,image/png"
          // accept="image/*"
          multiple
          id={`upload-image-${id}`}
          onChange={async (event: React.ChangeEvent<HTMLInputElement>) => {
            if (event.target.files && event.target.files.length > 0) {
              onChangeFile(event.target.files);
              event.target.value = "";
            }
          }}
          hidden
        />
        <div
          className={classNames(
            "border border-secondary/30 rounded-base flex flex-col justify-center items-center px-4 dark:border-secondary/30"
          )}
        >
          <div className="flex flex-col justify-center items-center py-[15px] px-12">
            <div className="text-btn-sm font-semibold text-secondary/30 dark:text-secondary/30 w-full truncate text-center">
              {isDragging
                ? t("release-to-upload-your-image")
                : t("add-file-or-drop-files-here")}
            </div>
          </div>
        </div>
      </label>
      {imageError ? (
        <div className="flex flex-col w-full md:w-auto gap-[15px] text-lg mt-2">
          <div className="flex flex-col gap-[5px]">
            {imageError && (
              <p className="mt-1 text-base text-[#FF4F42]">{`${imageError}`}</p>
            )}
          </div>
        </div>
      ) : null}
      {error && (
        <span className="mt-1 text-base leading-5 text-error ">{error}</span>
      )}
      <UploadFile
        filesPitch={filesPitch}
        onHandleDeleteFile={onHandleDeleteFile}
        onUploadCompleted={onUploadCompleted}
        setIsUpload={setIsUpload}
      />
    </div>
  );
};

export default AppUploadFileSection;

interface UploadFileProps {
  filesPitch: TFilePitch[];
  onHandleDeleteFile?: (file: TFilePitch) => void;
  onUploadCompleted?: (response: TFilePitch[]) => void;
  setIsUpload: React.Dispatch<React.SetStateAction<boolean>>;
}
const UploadFile = ({
  filesPitch,
  onHandleDeleteFile,
  onUploadCompleted,
  setIsUpload,
}: UploadFileProps) => {
  const [currentLengthOfFile, setCurrentLengthOfFile] = useState(0);
  const handleUploadFile = useCallback(async () => {
    if (filesPitch.length > 0 && filesPitch.length !== currentLengthOfFile) {
      setCurrentLengthOfFile(filesPitch.length);
      const listFileNotUploaded = filesPitch.filter((ele) => !ele.url);
      if (listFileNotUploaded.length === 0) return;
      setIsUpload(true);
      const formData = new FormData();
      listFileNotUploaded.forEach((file) => {
        if (file.file) formData.append("files", file.file);
      });
      try {
        // await new Promise((resolve, reject) => {
        //   setTimeout(() => {
        //     resolve(true);
        //   }, 100000);
        // });
        // onUploadCompleted?.([
        //   ...listFileNotUploaded.map((file) => ({
        //     url: file.file.name,
        //     file: file.file,
        //     isSuccess: true,
        //   })),
        // ]);
        const response = await UploadFileService.updateFileSupportAttachment(
          formData
        );
        if (response.status === 201) {
          const cloneArr = response.data.data.uploads.map(
            (ele, index: number) => {
              return {
                url: ele.success ? ele.publicUrl : ele.fileName || "",
                file: listFileNotUploaded[index].file,
                isSuccess: ele.success,
                name: ele.fileName || listFileNotUploaded[index].file?.name,
              };
            }
          );
          onUploadCompleted?.([...cloneArr]);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsUpload(false);
      }
    }
  }, [currentLengthOfFile, filesPitch, onUploadCompleted, setIsUpload]);
  useEffect(() => {
    handleUploadFile();
  }, [filesPitch, handleUploadFile]);

  console.log(filesPitch);

  return (
    <div className="flex flex-wrap items-center flex-row gap-[5px] pt-[8px]">
      {filesPitch.map((file: TFilePitch, index) => (
        <React.Fragment key={index}>
          {file.url ? (
            <div
              key={index}
              className="bg-[#000000]/[10%] flex items-center 
              dark:bg-[#000000]/[10%] py-[2px] px-[10px] 
                text-[12px] font-normal dark:text-[#000000]/[70%] text-[#000000]/[70%]
                justify-between gap-[20px] rounded-[5px] w-full md:w-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex-1 min-w-0 whitespace-normal break-words break-all">
                <span>{file.name}</span>
                <span className="text-primary">
                  {!!file.isSuccess ? "" : "(Failed)"}
                </span>
              </div>
              <div
                onClick={() => onHandleDeleteFile?.(file)}
                className="cursor-pointer"
              >
                <CloseIcon className="w-[14px] h-[14px]" />
              </div>
            </div>
          ) : (
            <div className="bg-[#000000]/[10%] py-[2px] px-[10px] dark:bg-[#ffffff]/[10%] rounded-[5px] flex flex-col justify-center items-center h-full mt-10 lg:mt-0">
              <div className="w-[15px] h-[15px] animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
