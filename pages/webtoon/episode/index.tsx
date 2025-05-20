import { NextPage } from "next";
import ReadEpisodeComponent from "../../../app/components/ReadEpisodeComponent";
import comicApi from "../../../app/services/query/endpoints/comic";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { EWebtoonEpisode } from "../../../app/classes/Comic";
import { ROUTER } from "../../../app/constants/route";
import { useAuthentication } from "../../../app/hooks/authentication";

const ReadEpisode: NextPage = () => {
  const router = useRouter();
  const webtoonEpisodeId = router.query.id;
  const [getEpisode, { isFetching }] = comicApi.useLazyGetEpisodeQuery();
  const [episode, setEpisode] = useState<EWebtoonEpisode>();
  useAuthentication(false);

  useEffect(() => {
    if (webtoonEpisodeId) {
      getEpisode({ id: Number(webtoonEpisodeId) }).then((res: any) => {
        if (res?.error) {
          if (res.error?.data?.type === "auth/token") {
            router.push(ROUTER.LOGIN);
          } else {
            router.push(`${ROUTER.WEBTOON}?id=${router.query.comic}`);
          }
        }
        setEpisode(res?.data?.data as EWebtoonEpisode);
      });
    }
  }, [webtoonEpisodeId]);

  return isFetching || !episode ? (
    <div className="flex flex-col flex-grow justify-center items-center h-[80vh] mt-10 lg:mt-0">
      <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
    </div>
  ) : (
    <ReadEpisodeComponent episode={episode} />
  );
};

export default ReadEpisode;
