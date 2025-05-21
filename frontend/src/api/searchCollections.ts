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
  by: "cid" | "cname" | "desc" | "full",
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

  const response = await fetch(`https://history.globalforce.io/api/nft/search/collections?${params.toString()}`);
  const data = await response.json();

  if ("statusCode" in data) {
    throw data;
  }

  return data as INftCollectionSearchResult;
};
