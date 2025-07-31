"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import ImageNext from "next/image";
// import UploadSimpleIcon from "@repo/assets/icons/UploadSimple.svg";
import classNames from "classnames";
// import { toastError } from "../base/Toast";
// import { UploadFileService } from "@/services/file/UploadService";
// import AppButton from "../base/AppButton";

const AppUploadFileSection = ({
  id,
  label,
  value,
  error,
  required,
  onChange,
}: {
  id: string;
  label?: string;
  value?: string;
  error?: string;
  required?: boolean;
  onChange?: (url: string | null) => void;
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isUpload, setIsUpload] = useState(false);
  const [urlImageUploaded, setUrlImageUploaded] = useState<string>("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  // const handleGetUrlUpload = async (file: File) => {
  //   // Sanitize the file name
  //   // eslint-disable-next-line no-useless-escape
  //   const sanitizedFileName = file.name.replace(/[^a-zA-Z0-9-_\.]/g, "_");
  //   try {
  //     return await UploadFileService.genSignatureUploadImage({
  //       keys: [sanitizedFileName],
  //       contentTypes: [file.type],
  //       folder: "banner",
  //     });
  //   } catch (error) {
  //     toastError("Failed to get pre-signed URL.");
  //     throw error;
  //   }
  // };

  // const handleUpload = async (file: File) => {
  //   try {
  //     await UploadFileService.updateProfileImage({ file });
  //   } catch (error) {
  //     toastError("Failed to upload image.");
  //     throw error;
  //   }
  // };

  // const actionUploadImage = useCallback(async (file: File) => {
  //   try {
  //     const res = await handleUpload(file);
  //     console.log(res);
  //     return "";
  //     // const parsed = new URL(url);
  //     // return `${parsed.origin}${parsed.pathname}`;
  //   } catch (error) {
  //     console.log(error);
  //     setIsDragging(false);
  //   }
  // }, []);

  const uploadImage = useCallback(
    async (file: File) => {
      const validFormats = ["image/jpeg", "image/png", "image/jpg"];
      const validExtensions = ["jpg", "jpeg", "png"];
      const fileExtension = file.name.split(".").pop()?.toLowerCase();
      if (
        !validFormats.includes(file.type) ||
        !fileExtension ||
        !validExtensions.includes(fileExtension)
      ) {
        setImageError("The image type must be .png or .jpeg or jpg");
        onChange?.(null);
        return;
      }

      const maxFileSize = 5 * 1024 * 1024;
      const TOLERANCE = 10 * 1024; // 10KB (10 * 1024 bytes)
      if (file.size > maxFileSize + TOLERANCE) {
        setImageError("The image size must be less than 5MB");
        onChange?.(null);
        return;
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
          setImageError("The image type must be 300 * 300 pixels or superior");
          onChange?.(null);
          return;
        }
        setImageError(null);

        try {
          setIsUpload(true);
          // const res = await UploadFileService.updateFileSupportAttachment({
          //   file,
          // });
          // console.log(res.data.data.publicUrl);

          const urlImage =
            "https://api.webtoon.sotatek.works/uploads/admin/content/1image_1753942010033_awcxg9.png";
          setUrlImageUploaded(urlImage || "");
          onChange?.(urlImage || null);
        } catch (error) {
          setIsDragging(false);
          console.log(error);
        } finally {
          setIsUpload(false);
        }
        URL.revokeObjectURL(imgURL);
      };

      img.onerror = (error) => {
        setImageError("Failed to load image: " + JSON.stringify(error));
        setIsDragging(false);
        onChange?.(null);
      };
    },
    [onChange]
  );

  // const onClear = useCallback(
  //   (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
  //     e.preventDefault();
  //     e.stopPropagation();

  //     setImageError(null);
  //     setIsUpload(false);
  //     setIsDragging(false);
  //     setUrlImageUploaded("");
  //     onChange?.(null);
  //   },
  //   [onChange]
  // );

  const renderImage = useMemo(() => {
    if (isUpload) {
      return (
        <div className="flex flex-row items-center justify-center w-full h-full min-h-[148px] text-gray2">
          Uploading...
        </div>
      );
      // return <Skeleton variant="rounded" className="w-full h-full" />
    }

    return (
      <div
        className={classNames(
          "border border-secondary/30 rounded-base flex flex-col justify-center items-center px-4"
        )}
      >
        {isDragging ? (
          <div>Release to upload your image!</div>
        ) : (
          <div className="flex flex-col justify-center items-center py-[15px] px-12">
            <div className="text-btn-sm font-semibold text-secondary/30">
              Add file or drop files here
            </div>

            {/* <AppButton
              variant="outlined"
              // icon={<UploadSimpleIcon />}
              type="button"
              className="flex-row-reverse gap-3 uppercase py-1! px-[18px]!"
              onClick={() => inputRef.current?.click()}
            >
              <span className="tracking-widest">Choose a file</span>
            </AppButton> */}
          </div>
        )}

        {
          <span className="flex md:hidden bg-white px-5 py-2 text-black font-medium leading-[19px] rounded-[40px]">
            Select Image
          </span>
        }
      </div>
    );
  }, [isDragging, isUpload]);
  return (
    <div>
      {label && (
        <div className="font-semibold text-base mb-2">
          {label} {required && <span className="text-error">*</span>}
        </div>
      )}
      <div className="upload-image-drag-drop flex flex-col w-full h-full">
        {!isUpload && (value || urlImageUploaded) ? (
          <div className="relative w-full h-full min-h-[148px]">
            <ImageNext
              alt=""
              src={(value || urlImageUploaded) as string}
              priority
              fill
              sizes=""
              loading="eager"
              className="object-cover rounded-[inherit] w-full h-full"
              draggable="false"
            />
            {/* <Close2Icon
              className="absolute top-2 right-2 bg-neutral text-white cursor-pointer rounded-[5px]"
              onClick={onClear}
              style={{
                boxShadow: "0px 4px 20px 0px #2828281A",
              }}
            /> */}
          </div>
        ) : (
          <label
            htmlFor={`upload-image-${id}`}
            className="w-full h-full overflow-hidden"
            onClick={(e) => isUpload && e.preventDefault()}
            onDrop={async (event) => {
              event.preventDefault();
              const files = event.dataTransfer.files;
              if (files && files[0]) {
                await uploadImage(files[0]);
              }
            }}
            onDragOver={(event) => {
              event.preventDefault();
              event.stopPropagation();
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
              id={`upload-image-${id}`}
              onChange={async (event: React.ChangeEvent<HTMLInputElement>) => {
                if (event.target.files && event.target.files.length > 0) {
                  const file = event.target.files[0];
                  if (!file) return;
                  await uploadImage(file);
                  event.target.value = "";
                }
              }}
              hidden
            />
            {renderImage}
          </label>
        )}

        {/* {imageError || fieldState.error ? (
        <div className="flex flex-col w-full md:w-auto gap-[15px] text-lg mt-2">
          <div className="flex flex-col gap-[5px]">
            {imageError && (
              <p className="mt-1 text-sm text-[#FF4F42]">{`${imageError}`}</p>
            )}
            {fieldState.error && (
              <p className="mt-1 text-sm text-[#FF4F42]">
                {`${fieldState.error.message}`}
              </p>
            )}
          </div>
        </div>
      ) : null} */}

        {imageError ? (
          <div className="flex flex-col w-full md:w-auto gap-[15px] text-lg mt-2">
            <div className="flex flex-col gap-[5px]">
              {imageError && (
                <p className="mt-1 text-base text-[#FF4F42]">{`${imageError}`}</p>
              )}
            </div>
          </div>
        ) : null}
      </div>
      {error && (
        <span className="mt-1 text-base leading-5 text-error ">{error}</span>
      )}
    </div>
  );
};

export default AppUploadFileSection;
