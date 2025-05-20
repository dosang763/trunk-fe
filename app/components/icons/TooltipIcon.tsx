type Props = {
  className?: string;
  fill: string;
};

const TootipIcon = ({ className, fill }: Props): React.ReactElement => {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="16" height="16" rx="8" fill={fill} fillOpacity="0.5" />
      <path
        d="M6.55 12.5V7.121H8.475V12.5H6.55ZM7.507 6.494C7.221 6.494 6.98267 6.39867 6.792 6.208C6.60133 6.01 6.506 5.76433 6.506 5.471C6.506 5.185 6.60133 4.943 6.792 4.745C6.98267 4.547 7.221 4.448 7.507 4.448C7.80767 4.448 8.04967 4.547 8.233 4.745C8.42367 4.943 8.519 5.185 8.519 5.471C8.519 5.76433 8.42367 6.01 8.233 6.208C8.04967 6.39867 7.80767 6.494 7.507 6.494Z"
        fill="white"
      />
    </svg>
  );
};
export default TootipIcon;
