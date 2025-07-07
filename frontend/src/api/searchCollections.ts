import { getHistoryApiBaseUrl } from "utils/getHistoryApiBaseUrl";

export interface NftCollectionSearchItem {
  cid: number,
  cname: string,
  cdesc: string,
  cowner: string,
  volume: number,
  base64: string,
  [key: string]: any;
}

export interface INftCollectionSearchResult {
  error: boolean;
  total: number;
  result: NftCollectionSearchItem[];
}

export const searchCollections = async (
  by: "cowner" |"cid" | "cname" | "desc" | "full",
  query: string,
  limit: number,
  position: number,
  sort: "asc" | "desc" = "desc",
  asset: boolean = true
): Promise<INftCollectionSearchResult> => {
  const params = new URLSearchParams({
    by,
    query,
    limit: String(limit),
    position: String(position),
    sort,
    asset: String(asset)
  });

  const baseUrl = getHistoryApiBaseUrl()

  const response = await fetch(`${baseUrl}/nft/search/collections?${params.toString()}`);
  const data = await response.json();

  if ("statusCode" in data) {
    throw data;
  }

  return data as INftCollectionSearchResult;
};
