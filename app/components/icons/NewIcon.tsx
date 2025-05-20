const NewIcon = () => {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_d_2926_18281)">
        <rect
          x="4"
          y="2"
          width="20"
          height="20"
          rx="10"
          fill="#EE312F"
          shapeRendering="crispEdges"
        />
        <path
          d="M10.63 16V8.91H11.88L12.42 10.36V16H10.63ZM15.52 16L11.38 10.74L11.88 8.91L16.03 14.17L15.52 16ZM15.52 16L15.06 14.51V8.91H16.85V16H15.52Z"
          fill="white"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_2926_18281"
          x="0"
          y="0"
          width="28"
          height="28"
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
          <feOffset dy="2" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2926_18281" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_2926_18281"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default NewIcon;
