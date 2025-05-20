import Icon from "../bases/Icon";

interface Props {
  className?: string;
}

export const SGTIconHeader = ({ className }: Props) => {
  return (
    <Icon viewBoxHeight={205} viewBoxWidth={203} className={className}>
      <path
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
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0" />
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
      </defs>
    </Icon>
  );
};
