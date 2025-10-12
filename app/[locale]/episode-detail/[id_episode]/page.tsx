import ReadEpisode from "@/components/pages/episode/ReadEpisode";
// import { ContentService } from "@/services/content/ContentService";
// import { Metadata } from "next";

type Params = Promise<{ id_episode: string }>;
type SearchParams = Promise<{ id: string, }>;
// export async function generateMetadata(props: {
//   searchParams: SearchParams;
//   params: Params;
// }): Promise<Metadata> {
//   try {
//     const { id_episode } = await props.params;
//     const resEpisodeDetail = await ContentService.getEpisodeDetail({
//       id: Number(id_episode),
//     });
//     const episodeDetail = resEpisodeDetail.data.data;
//     return {
//       title: `${episodeDetail.content.title} | Episode ${episodeDetail?.episodeString || episodeDetail?.episodeNumber} - SmileToon`,
//     };
//   } catch {
//     return {
//       title: `SmileToon - 404`,
//     };
//   }
// }

export const metadata = {
  title: "",
};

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
