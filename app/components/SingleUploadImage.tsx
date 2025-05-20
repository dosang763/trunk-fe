import React, { useEffect } from "react";
import resourceApi from "../services/query/endpoints/resource";
import { TParamsUploadImage } from "../classes/Resource";
import CloseXIcon from "./icons/CloseXIcon";
import { TFilePitch } from "./CustomerServiceQAForm";
import { useCallback } from "react";
import { useState } from "react";

type IProps = {
  listFile: TFilePitch[];
  onUpload?: (response: { url: string; file: File }[]) => void;
  url?: string | null;
  onDelete?: (url: string) => void;
  updateLoading?: (loading: boolean) => void;
};

function SingleUploadImage({ listFile, onUpload, url, onDelete, updateLoading }: IProps) {
  const [uploadFile] = resourceApi.useUploadImageMutation();
  const [currentLengthOfFile, setCurrentLengthOfFile] = useState(0);

  const handleUploadFile = useCallback(async () => {
    if (listFile.length > 0 && listFile.length !== currentLengthOfFile) {
      updateLoading && updateLoading(true);
      setCurrentLengthOfFile(listFile.length);
      const listFileNotUploaded = listFile.filter((ele) => !ele.url);
      const response = await Promise.all(
        listFileNotUploaded.map(async (file) => {
          const formData = new FormData();
          formData.append("image", file.file);

          const params: TParamsUploadImage = {
            folder: "customer",
            formData: formData,
          };
          return await uploadFile(params);
        }),
      );
      if (response && response.length > 0) {
        const cloneArr = response.map((ele: any, index: number) => {
          return { url: ele.data?.data.path, file: listFileNotUploaded[index].file };
        });
        onUpload && onUpload([...cloneArr]);
      }
    }
  }, [listFile, uploadFile, currentLengthOfFile, onUpload, updateLoading]);

  const handleDeleteFile = useCallback(
    (file: TFilePitch) => {
      onDelete && onDelete(file.url);
      setCurrentLengthOfFile(listFile.length - 1);
    },
    [listFile.length, onDelete],
  );

  useEffect(() => {
    handleUploadFile();
  }, [listFile]);

  // useEffect(() => {
  //     if (file) {
  //         const upload = async () => {
  //             try {
  //                 const formData = new FormData();
  //                 formData.append("image", file);

  //                 const params: TParamsUploadImage = {
  //                     folder: "customer",
  //                     formData: formData,
  //                 };
  //                 const res: any = await uploadFile(params);
  //                 onUpload && res.data?.data.path && onUpload(file, res.data?.data.path);
  //             } catch (error) {
  //                 return null;
  //             }
  //         };
  //         upload();
  //     }
  // }, [file, uploadFile]);

  return (
    <div className="flex flex-wrap items-center flex-col lg:flex-row gap-[5px] pt-[8px]">
      {listFile.map((file: TFilePitch, index) => (
        <>
          {file.url ? (
            <div
              key={index}
              className="bg-[#000000]/[10%] flex items-center 
                                        dark:bg-[#ffffff]/[10%] py-[2px] px-[10px] 
                                        text-[12px] font-normal dark:text-[#ffffff]/[70%] text-[#000000]/[70%]
                                        justify-between gap-[20px] rounded-[5px] w-full lg:w-auto
                                        "
              onClick={(e) => e.stopPropagation()}
            >
              <div>{file.file.name}</div>
              <div onClick={() => handleDeleteFile(file)} className="cursor-pointer">
                <CloseXIcon className="w-[14px] h-[14px]" />
              </div>
            </div>
          ) : (
            <div className="bg-[#000000]/[10%] py-[2px] px-[10px] dark:bg-[#ffffff]/[10%] rounded-[5px] flex flex-col justify-center items-center h-full mt-10 lg:mt-0">
              <div className="w-[15px] h-[15px] animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
            </div>
          )}
        </>
      ))}
    </div>
  );
}

export default SingleUploadImage;
