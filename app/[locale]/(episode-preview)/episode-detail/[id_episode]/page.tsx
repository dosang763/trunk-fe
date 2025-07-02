import ReadEpisode from "@/components/pages/episode/ReadEpisode";
import { ContentService } from "@/services/content/ContentService";
import { Metadata } from "next";

interface IParamPage {
  params: Promise<{ id_episode: string }>;
  searchParams: Promise<{ id?: string }>;
}
export async function generateMetadata({
  searchParams,
}: IParamPage): Promise<Metadata> {
  const { id: idContent } = await searchParams;
  const res = await ContentService.getContentDetail({
    id: Number(idContent),
  });
  const content = res.data.data.content;
  const episode = content.episodes.find((i) => i.id === Number(idContent));
  return {
    title: `${content.title} | Episode ${episode?.title}`,
  };
}

const Page = async ({ params, searchParams }: IParamPage) => {
  const { id_episode } = await params;
  const { id: idContent } = await searchParams;
  return <ReadEpisode id={id_episode} idContent={idContent} />;
};

export default Page;
