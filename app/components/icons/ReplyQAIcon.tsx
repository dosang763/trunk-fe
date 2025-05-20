import Icon from "../bases/Icon";

type Props = {
  className?: string;
};
const ReplyQAIcon = ({ className }: Props): React.ReactElement => {
  return (
    <Icon className={className} viewBoxWidth={42} viewBoxHeight={42}>
      <path
        d="M12 28.5H11V29.5H12V28.5ZM32 28.5L22 22.7265V34.2735L32 28.5ZM11 14.5V28.5H13V14.5H11ZM12 29.5H23V27.5H12V29.5Z"
        fill="#00A0F2"
      />
    </Icon>
  );
};
export default ReplyQAIcon;
