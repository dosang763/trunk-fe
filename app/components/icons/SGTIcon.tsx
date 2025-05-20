import React from "react";
import { useAppSelector } from "../../hooks/common";
import Icon from "../bases/Icon";

interface Props {
  className?: string;
  bAlwayDark?: boolean;
}

export const SGTIcon = ({ className, bAlwayDark }: Props) => {
  const { theme } = useAppSelector((state) => state.accessibility);
  if (theme === "dark" || bAlwayDark) {
    return (
      <Icon viewBoxHeight={130} viewBoxWidth={130} className={className}>
        {/* <path
                    d="M194.451 26.8714L11.6634 0C5.41425 0 0.414917 4.99933 0.414917 11.2485V101.861C0.414917 109.673 6.66408 115.922 14.4755 115.922H44.4715C52.283 115.922 58.5321 122.171 58.5321 129.983V197.474C58.5321 199.036 59.157 200.598 59.782 201.848C62.5941 205.91 68.8432 205.91 71.9678 201.848L141.334 116.234C142.271 115.922 143.208 115.61 144.146 115.61H188.202C196.014 115.61 202.263 109.36 202.263 101.549V34.6828C202.263 30.3084 198.826 26.8714 194.451 26.8714Z"
                    fill="white"
                />
                <g filter="url(#filter0_i_56_249)">
                    <path
                        d="M141.021 116.234L71.6554 201.848C70.4056 203.41 68.8433 204.035 67.281 204.66H133.522C137.897 204.66 141.646 200.911 141.646 196.536V115.922C141.646 116.234 141.334 116.234 141.021 116.234Z"
                        fill="url(#paint0_linear_56_249)"
                    />
                </g>
                <defs>
                    <filter
                        id="filter0_i_56_249"
                        x="67.281"
                        y="115.922"
                        width="74.365"
                        height="92.7382"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend
                            mode="normal"
                            in="SourceGraphic"
                            in2="BackgroundImageFix"
                            result="shape"
                        />
                        <feColorMatrix
                            in="SourceAlpha"
                            type="matrix"
                            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                            result="hardAlpha"
                        />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                        <feColorMatrix
                            type="matrix"
                            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"
                        />
                        <feBlend mode="normal" in2="shape" result="effect1_innerShadow_56_249" />
                    </filter>
                    <linearGradient
                        id="paint0_linear_56_249"
                        x1="125.398"
                        y1="129.67"
                        x2="151.847"
                        y2="183.539"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#7B0100" />
                        <stop offset="1" stopColor="#FF3230" />
                    </linearGradient>
                </defs> */}
        <path
          d="M27.28 19.48L12.92 64.22L22.7 74.49L0 98.02L13.26 116H107.26L117.31 67.2L109.58 58.7L129.57 33.07L116.98 19.48H27.28Z"
          fill="black"
        />
        <path
          d="M43 53.94V53.92L52.53 53.9L11.14 97.3L93.33 97.14V97.09L93.37 97.16L101.72 60.27C97.09 68.86 89.92 70.75 85.86 71.09H82.97C82.85 71.09 82.77 71.07 82.77 71.07V71.09L69.95 71.11L111.33 27.71L32.95 27.86L32.88 27.68L32.82 27.86H32.79L32.77 27.99L20.94 62.91C28 55.51 36.38 54.12 40.47 53.91L42.98 53.93L43 53.94Z"
          fill="#FF1D1D"
        />
      </Icon>
    );
  }

  return (
    <Icon viewBoxHeight={130} viewBoxWidth={130} className={className}>
      {/* <path
                d="M260.125 35.9344L15.6878 0C7.33092 0 0.645447 6.68548 0.645447 15.0423V136.217C0.645447 146.663 9.00229 155.019 19.4483 155.019H59.5612C70.0072 155.019 78.3641 163.376 78.3641 173.822V264.076C78.3641 266.165 79.1998 268.255 80.0355 269.926C83.796 275.358 92.1529 275.358 96.3313 269.926L189.092 155.437C190.346 155.019 191.599 154.602 192.853 154.602H251.769C262.215 154.602 270.571 146.245 270.571 135.799V46.3805C270.571 40.5307 265.975 35.9344 260.125 35.9344Z"
                fill="#111111"
            />
            <g filter="url(#filter0_i_56_241)">
                <path
                    d="M188.674 155.437L95.9135 269.926C94.2421 272.015 92.1529 272.851 90.0637 273.687H178.646C184.496 273.687 189.51 268.673 189.51 262.823V155.02C189.51 155.437 189.092 155.437 188.674 155.437Z"
                    fill="url(#paint0_linear_56_241)"
                />
            </g>
            <defs>
                <filter
                    id="filter0_i_56_241"
                    x="90.0637"
                    y="155.02"
                    width="99.4464"
                    height="122.667"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="BackgroundImageFix"
                        result="shape"
                    />
                    <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                    />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                    <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"
                    />
                    <feBlend mode="normal" in2="shape" result="effect1_innerShadow_56_241" />
                </filter>
                <linearGradient
                    id="paint0_linear_56_241"
                    x1="167.782"
                    y1="173.405"
                    x2="203.152"
                    y2="245.443"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="#7B0100" />
                    <stop offset="1" stopColor="#FF3230" />
                </linearGradient>
            </defs> */}
      <path
        d="M27.28 19.48L12.92 64.22L22.7 74.49L0 98.02L13.26 116H107.26L117.31 67.2L109.58 58.7L129.57 33.07L116.98 19.48H27.28Z"
        fill="black"
      />
      <path
        d="M43 53.94V53.92L52.53 53.9L11.14 97.3L93.33 97.14V97.09L93.37 97.16L101.72 60.27C97.09 68.86 89.92 70.75 85.86 71.09H82.97C82.85 71.09 82.77 71.07 82.77 71.07V71.09L69.95 71.11L111.33 27.71L32.95 27.86L32.88 27.68L32.82 27.86H32.79L32.77 27.99L20.94 62.91C28 55.51 36.38 54.12 40.47 53.91L42.98 53.93L43 53.94Z"
        fill="#FF1D1D"
      />
    </Icon>
  );
};
