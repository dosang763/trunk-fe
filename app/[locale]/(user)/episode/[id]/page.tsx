import ContentDetail from "@/components/pages/episode/ContentDetail";
import { Metadata } from "next";
import { useAppSelector } from "@/stores/hook";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { contentDetail } = useAppSelector((state) => state.content);
  return {
    title: `Trunk - ${contentDetail?.content?.title}`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ContentDetail id={id} />;
}
