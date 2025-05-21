import { IResult } from "api/getNFT";

export interface INftSearchResult {
  error: boolean;
  total: number;
  result: IResult[];
}

export const searchTokens = async (
  by: "tid" | "cid" | "towner" | "tcreator" | "asset_id" | "sell" | "tstake" | "tfreezetime" | "tlifetime" | "full",
  query: string,
  limit: number,
  position: number,
  sort: "asc" | "desc" = "desc"
): Promise<INftSearchResult> => {
  const params = new URLSearchParams({
    by,
    query,
    limit: String(limit),
    position: String(position),
    sort
  });

  const response = await fetch(`https://history.globalforce.io/api/nft/search/tokens?${params.toString()}`);
  const data = await response.json();

  if ("statusCode" in data) {
    throw data;
  }

  return data as INftSearchResult;
};
