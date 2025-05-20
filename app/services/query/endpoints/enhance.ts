import { TFeeMintCharacterOfOwnerQuery, TFeeMintCharacterReturn } from "../../../classes/Breed";
import { TEnhanceCharacterArgs, TEnhanceCharacterReturn } from "../../../classes/Enhance";
import api from "../api";

const enhanceApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getEnhanceCharacters: builder.query<TFeeMintCharacterReturn, TFeeMintCharacterOfOwnerQuery>({
      query: (args) => ({
        url: "/nft/character/enhance",
        params: args,
      }),
    }),
    enhanceCharacters: builder.mutation<TEnhanceCharacterReturn, TEnhanceCharacterArgs>({
      query: (args) => ({
        url: "/nft/character/enhance",
        body: args,
        method: "POST",
      }),
    }),
  }),
});

export default enhanceApi;
