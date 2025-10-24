import ContentDetail from "@/components/pages/episode/ContentDetail";
import { ContentService } from "@/services/content/ContentService";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  try {
    const { id } = await params;
    const res = await ContentService.getContentDetail({
      id: Number(id),
    });
    const content = res.data.data.content;
    return {
      title: `SmileToon - ${content?.title}`,
    };
  } catch {
    return {
      // title: `SmileToon - 404`,
    };
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ContentDetail id={id} />;
}
