import React from "react";
import Icon from "../bases/Icon";

interface Props {
  className?: string;
}

export const SnsMediumIcon = ({ className }: Props) => {
  return (
    <Icon
      viewBoxHeight={19}
      viewBoxWidth={32}
      className={className}
      fillRule="evenodd"
      clipRule="evenodd"
    >
      <g clipPath="url(#clip0_1230_23055)">
        <path d="M18.161 9.50015C18.161 14.4706 14.159 18.5 9.2225 18.5C4.28602 18.5 0.283691 14.4697 0.283691 9.50015C0.283691 4.53057 4.28572 0.5 9.2225 0.5C14.1593 0.5 18.161 4.52966 18.161 9.50015ZM27.9668 9.50015C27.9668 14.1788 25.9658 17.9731 23.4974 17.9731C21.029 17.9731 19.028 14.1788 19.028 9.50015C19.028 4.82151 21.0287 1.02721 23.4971 1.02721C25.9655 1.02721 27.9665 4.82029 27.9665 9.50015M31.9777 9.50015C31.9777 13.6911 31.274 17.0906 30.4058 17.0906C29.5375 17.0906 28.8342 13.692 28.8342 9.50015C28.8342 5.30832 29.5378 1.90973 30.4058 1.90973C31.2737 1.90973 31.9777 5.30802 31.9777 9.50015Z" />
      </g>
      <defs>
        <clipPath id="clip0_1230_23055">
          <rect width="31.694" height="18" fill="white" transform="translate(0.283691 0.5)" />
        </clipPath>
      </defs>
    </Icon>
  );
};
