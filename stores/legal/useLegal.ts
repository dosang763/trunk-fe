import { useCallback, useState } from "react";
import { ILegal, TLegalParams } from "./LegalService.type";
import { LegalService } from "./LegalService";

const useLegal = () => {
  const [legalList, setLegalList] = useState<ILegal[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchLegalList = useCallback(async (params: TLegalParams) => {
    try {
      setIsLoading(true);
      const res = await LegalService.getLegalList(params);
      const { data } = res.data.data;
      setLegalList(data);
      setIsLoading(false);
    } catch (err) {
      console.log(err);
    }
  }, []);
  return { legalList, isLoading, setIsLoading, setLegalList, fetchLegalList };
};

export default useLegal;
