import { useCallback, useState } from "react";
import {
  ILegal,
  TLegalDetailByNameParams,
  TLegalParams,
} from "./LegalService.type";
import { LegalService } from "./LegalService";

const useLegal = () => {
  const [legalList, setLegalList] = useState<ILegal[]>([]);
  const [legalDetailByName, setLegalDetailByName] = useState<ILegal>();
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
  const fetchLegalDetailByName = useCallback(
    async (params: TLegalDetailByNameParams) => {
      try {
        setIsLoading(true);
        const res = await LegalService.getLegalDetailByName(params);
        const { data } = res.data.data;
        setLegalDetailByName(data);
        setIsLoading(false);
      } catch (err) {
        console.log(err);
      }
    },
    []
  );
  return {
    legalList,
    legalDetailByName,
    isLoading,
    setIsLoading,
    setLegalList,
    fetchLegalList,
    fetchLegalDetailByName,
  };
};

export default useLegal;
