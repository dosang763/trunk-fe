import ContentDetail from "@/components/pages/episode/ContentDetail";
import { ContentService } from "@/services/content/ContentService";
import { ContentGenre } from "@/services/content/types/ContentDetail.type";
import { stripHtml, truncateText } from "@/utils";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ webtoonId: string; "webtoon-title": string }>;
}): Promise<Metadata> {
  try {
    const { webtoonId } = await params;
    const res = await ContentService.getContentDetail({
      id: Number(webtoonId),
    });
    const content = res.data.data.content;

    const raw = content?.description || "";
    const clean = stripHtml(raw);
    const textDescription = truncateText(clean, 160);
    const validGenres = content?.contentGenres.filter(
      (item: ContentGenre) => item?.genre?.name
    );
    const genreNames = (
      validGenres?.map((item: ContentGenre) => item?.genre?.name) || []
    ).slice(0, 2);

    return {
      title: `${content?.title} – Smiletoon`,
      keywords: [
        "Smiletoon",
        content?.title || "",
        genreNames.join(", ") || "",
        content?.author?.name || "",
      ],
      description: `Read ${content?.title || ""} online on Smiletoon.
      ${textDescription && `${textDescription}.`}
      Genre: ${genreNames.join(", ") || ""}.
      By ${content?.author?.name ?? "Smiletoon Originals"}`,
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
  params: Promise<{ webtoonId: string; "webtoon-title": string }>;
}) {
  const { webtoonId } = await params;
  return <ContentDetail id={webtoonId} />;
}
