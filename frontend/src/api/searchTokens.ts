import { IResult } from "api/getNFT";
import { getHistoryApiBaseUrl } from "utils/getHistoryApiBaseUrl";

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
  sort: "asc" | "desc" = "desc",
  asset: boolean = true,
  sort_key?: "cid" | "towner" | "tcreator" | "asset_id" | "sell" | "tstake" | "tfreezetime" | "tlifetime",
  sort_value?: string
): Promise<INftSearchResult> => {
  const params = new URLSearchParams({
    by,
    query,
    limit: String(limit),
    position: String(position),
    sort,
    asset: String(asset),
    ...(sort_key && { sort_key }),
    ...(sort_value && { sort_value })
  });

  const baseUrl = getHistoryApiBaseUrl()

  const response = await fetch(`${baseUrl}/nft/search/tokens?${params.toString()}`);
  const data = await response.json();

  if ("statusCode" in data) {
    throw data;
  }

  return data as INftSearchResult;
};
