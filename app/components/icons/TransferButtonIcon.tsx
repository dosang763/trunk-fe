import React from "react";

type Props = {
  className?: string;
};

const TransferButtonIcon = ({ className }: Props) => {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle opacity="0.1" cx="50" cy="50" r="35" fill="#D72E33" />
      <g filter="url(#filter0_d_1617_54400)">
        <rect
          x="20"
          y="20"
          width="60"
          height="60"
          rx="30"
          fill="url(#paint0_linear_1617_54400)"
          shapeRendering="crispEdges"
        />
        <path
          d="M61.3283 46.8379L56.6617 42.1712C56.5529 42.0625 56.4237 41.9762 56.2816 41.9173C56.1395 41.8584 55.9872 41.8281 55.8333 41.8281C55.5226 41.8281 55.2247 41.9515 55.005 42.1712C54.7853 42.3909 54.6619 42.6889 54.6619 42.9996C54.6619 43.3103 54.7853 43.6082 55.005 43.8279L57.6883 46.4996H44.1667C43.8572 46.4996 43.5605 46.6225 43.3417 46.8413C43.1229 47.0601 43 47.3568 43 47.6662C43 47.9757 43.1229 48.2724 43.3417 48.4912C43.5605 48.71 43.8572 48.8329 44.1667 48.8329H60.5C60.7303 48.8317 60.9552 48.7624 61.1462 48.6337C61.3372 48.505 61.4858 48.3226 61.5733 48.1096C61.6627 47.8971 61.6871 47.6629 61.6435 47.4366C61.5999 47.2103 61.4902 47.002 61.3283 46.8379ZM55.8333 51.1662H39.5C39.2697 51.1674 39.0448 51.2367 38.8538 51.3654C38.6628 51.4941 38.5142 51.6765 38.4267 51.8896C38.3373 52.102 38.3129 52.3362 38.3565 52.5625C38.4001 52.7888 38.5098 52.9972 38.6717 53.1612L43.3383 57.8279C43.4468 57.9372 43.5758 58.024 43.718 58.0833C43.8602 58.1425 44.0127 58.173 44.1667 58.173C44.3207 58.173 44.4732 58.1425 44.6153 58.0833C44.7575 58.024 44.8865 57.9372 44.995 57.8279C45.1044 57.7194 45.1911 57.5904 45.2504 57.4482C45.3096 57.3061 45.3401 57.1536 45.3401 56.9996C45.3401 56.8456 45.3096 56.6931 45.2504 56.5509C45.1911 56.4087 45.1044 56.2797 44.995 56.1712L42.3117 53.4996H55.8333C56.1428 53.4996 56.4395 53.3766 56.6583 53.1579C56.8771 52.9391 57 52.6423 57 52.3329C57 52.0235 56.8771 51.7267 56.6583 51.5079C56.4395 51.2892 56.1428 51.1662 55.8333 51.1662Z"
          fill="white"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_1617_54400"
          x="0"
          y="0"
          width="100"
          height="100"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="10" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1617_54400" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_1617_54400"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_1617_54400"
          x1="80"
          y1="20"
          x2="20"
          y2="80"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D72E33" />
          <stop offset="1" stopColor="#A31A1E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default TransferButtonIcon;
