import React from "react";

interface TitleFormProps {
  title: string;
}

const TitleForm: React.FC<TitleFormProps> = ({ title }) => {
  return (
    <div className="flex justify-center items-center">
      <div className="border-t-[1px] flex-1 border-Background-Utilities-Non-opaque dark:border-Dark-Background-Utilities-Non-opaque"></div>
      <div className="px-[10px] title-small-m text-Label-Secondary dark:text-Dark-Label-Secondary">
        {title}
      </div>
      <div className="border-t-[1px] flex-1 border-Background-Utilities-Non-opaque dark:border-Dark-Background-Utilities-Non-opaque"></div>
    </div>
  );
};

export default TitleForm;
