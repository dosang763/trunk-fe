import { DetailedHTMLProps, HTMLAttributes } from "react";

export default function Main(
  props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
) {
  return (
    <main
      {...props}
      className="min-h-[calc(100vh-48px)] lg:min-h-[calc(100vh-64px)] dark:bg-primary2 bg-white pb-[100px]" // pb-[55px] md:pb-[60px]
    />
  );
}
