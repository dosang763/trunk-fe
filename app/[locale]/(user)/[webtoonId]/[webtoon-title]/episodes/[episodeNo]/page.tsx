import ReadEpisode from "@/components/pages/episode/ReadEpisode";
import { ContentService } from "@/services/content/ContentService";
import { Metadata } from "next";
import { getEpisodeDisplayNo, stripHtml, truncateText } from "@/utils";
import { ContentGenre } from "@/services/content/types/ContentDetail.type";

type Params = Promise<{
  webtoonId: string;
  "webtoon-title": string;
  episodeNo: string;
}>;

export async function generateMetadata(props: {
  params: Params;
}): Promise<Metadata> {
  try {
    const params = await props.params;
    const contentId = Number(params.webtoonId);
    const epNoParam = decodeURIComponent(params.episodeNo);
    const resContent = await ContentService.getContentDetail({ id: contentId });
    const content = resContent.data.data?.content;
    const episodes = content?.episodes || [];
    const target =
      episodes.find((ep) => getEpisodeDisplayNo(ep) === epNoParam) ||
      episodes.find(
        (ep) => String(ep.episodeNumber ?? "") === String(epNoParam)
      ) ||
      episodes.find((ep) => String(ep.id) === String(epNoParam));

    const raw = content?.description || "";
    const clean = stripHtml(raw);
    const textDescription = truncateText(clean, 160);
    const validGenres = content?.contentGenres.filter(
      (item: ContentGenre) => item?.genre?.name
    );
    const genreNames = (
      validGenres?.map((item: ContentGenre) => item?.genre?.name) || []
    ).slice(0, 2);

    const displayNo = target ? getEpisodeDisplayNo(target) : epNoParam;
    return {
      title: `${
        content?.title ?? "SmileToon"
      } | Episode ${displayNo} - SmileToon`,
      keywords: [
        "Smiletoon",
        content?.title || "",
        genreNames.join(", ") || "",
        content?.author?.name || "",
      ],
      description: `Read episode ${displayNo} of ${
        content?.title || ""
      } online on Smiletoon.
      ${textDescription && `${textDescription}.`}
      Genre: ${genreNames.join(", ") || ""}.
      By ${content?.author?.name || ""}.`,
    };
  } catch {
    return { title: "SmileToon - 404" };
  }
}

export default async function Page(props: { params: Params }) {
  const params = await props.params;
  const contentIdStr = params.webtoonId;
  const contentId = Number(contentIdStr);
  const epNoParam = decodeURIComponent(params.episodeNo);

  const resContent = await ContentService.getContentDetail({ id: contentId });
  const content = resContent.data.data?.content;
  const episodes = content?.episodes || [];
  const target =
    episodes.find((ep) => getEpisodeDisplayNo(ep) === epNoParam) ||
    episodes.find(
      (ep) => String(ep.episodeNumber ?? "") === String(epNoParam)
    ) ||
    episodes.find((ep) => String(ep.id) === String(epNoParam));

  const episodeIdStr = target?.id ? String(target.id) : "";
  return <ReadEpisode id={episodeIdStr} idContent={contentIdStr} />;
}
