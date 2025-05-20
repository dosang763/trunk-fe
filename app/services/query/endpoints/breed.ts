import {
  TBreedCharacterReturn,
  TFeeMintCharacterOfOwnerArgs,
  TFeeMintCharacterOfOwnerQuery,
  TFeeMintCharacterReturn,
} from "../../../classes/Breed";
import { TCharacterCollectionReturn } from "../../../classes/Character";
import { TCollectionQuery } from "../../../classes/User";
import api from "../api";

const breedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getBreedFee: builder.query<TFeeMintCharacterReturn, TFeeMintCharacterOfOwnerQuery>({
      query: (args) => ({
        url: "/breed/fee",
        params: args,
      }),
    }),
    breedCharacters: builder.mutation<TBreedCharacterReturn, TFeeMintCharacterOfOwnerArgs>({
      query: (args) => ({
        url: "/breed",
        body: args,
        method: "POST",
      }),
    }),
    getCharacterListAfterMint: builder.query<TCharacterCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/character/collection",
        method: "POST",
        body: {
          ...args,
          status: ["none"],
          mintable: true,
        },
      }),
    }),
  }),
});

export default breedApi;
