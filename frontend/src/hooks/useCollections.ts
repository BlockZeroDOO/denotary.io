import { useState, useEffect, useCallback } from 'react';
import { NftCollectionSearchItem, searchCollections } from 'api/searchCollections';
import { useSelector } from "react-redux";
import { RootState } from "store/store";

export const useCollections = (account: string | null) => {
  const [collections, setCollections] = useState<NftCollectionSearchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const isConnected = useSelector((state: RootState) => state.realtime.connected);

  const fetchCollections = useCallback(async () => {
    if (account && isConnected) {
      setLoading(true);
      try {
        const response = await searchCollections('cowner', account, 1, 0, "desc", false);
        if (response?.total >= 0) {
          setCollections(response.result || []);
        }
      } catch {
        console.error("[useCollections]: failed to fetch collections");
      } finally {
        setLoading(false);
      }
    }
  }, [account, isConnected]);

  useEffect(() => {
    if (collections.length === 0) fetchCollections();
  }, [fetchCollections, collections.length]);

  return { collections, loading, refetch: fetchCollections };
};