import React from "react";

interface Props extends React.SVGAttributes<SVGElement> {
  pathColor?: string;
}

const SwapHeaderIcon = ({ className, ...props }: Props) => {
  return (
    <svg
      width="427"
      height="60"
      viewBox="0 0 427 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <mask id="path-1-inside-1_138_829" fill="white">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10.5 0C4.97715 0 0.5 4.47715 0.5 10V50C0.5 55.5228 4.97714 60 10.5 60H372.5L426.5 31.6667L372.5 0H10.5Z"
        />
      </mask>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.5 0C4.97715 0 0.5 4.47715 0.5 10V50C0.5 55.5228 4.97714 60 10.5 60H372.5L426.5 31.6667L372.5 0H10.5Z"
        fill="#FAEEE5"
      />
      <path
        d="M372.5 60V62H372.993L373.429 61.771L372.5 60ZM426.5 31.6667L427.429 33.4377L430.619 31.7638L427.512 29.9414L426.5 31.6667ZM372.5 0L373.512 -1.72524L373.043 -2H372.5V0ZM2.5 10C2.5 5.58172 6.08172 2 10.5 2V-2C3.87258 -2 -1.5 3.37258 -1.5 10H2.5ZM2.5 50V10H-1.5V50H2.5ZM10.5 58C6.08172 58 2.5 54.4183 2.5 50H-1.5C-1.5 56.6274 3.87257 62 10.5 62V58ZM372.5 58H10.5V62H372.5V58ZM373.429 61.771L427.429 33.4377L425.571 29.8956L371.571 58.229L373.429 61.771ZM427.512 29.9414L373.512 -1.72524L371.488 1.72524L425.488 33.3919L427.512 29.9414ZM10.5 2H372.5V-2H10.5V2Z"
        fill="#F5E5D9"
        mask="url(#path-1-inside-1_138_829)"
      />
    </svg>
  );
};

export default SwapHeaderIcon;
