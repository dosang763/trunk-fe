import ReadEpisode from "@/components/pages/episode/ReadEpisode";
import { ContentService } from "@/services/content/ContentService";
import { Metadata } from "next";

type Params = Promise<{ id_episode: string }>;
type SearchParams = Promise<{ id: string }>;
export async function generateMetadata(props: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  try {
    const { id: idContent } = await props.searchParams;
    const res = await ContentService.getContentDetail({
      id: Number(idContent),
    });
    const content = res.data.data.content;
    const episode = content.episodes.find((i) => i.id === Number(idContent));
    return {
      title: `${content.title} | Episode ${episode?.title} - SmileToon`,
    };
  } catch {
    return {
      title: `SmileToon - 404`,
    };
  }
}

export default async function Page(props: {
  params: Params;
  searchParams: SearchParams;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const { id_episode } = params;
  const { id: idContent } = searchParams;
  return <ReadEpisode id={id_episode} idContent={idContent} />;
}
