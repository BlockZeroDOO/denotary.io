import { useState, useEffect } from 'react';
import { NftCollectionSearchItem, searchCollections } from 'api/searchCollections';

export const useCollections = (account: string | null) => {
  const [collections, setCollections] = useState<NftCollectionSearchItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (account) {
      setLoading(true);
      const loadCollections = async () => {
        try {
          const response = await searchCollections('cowner', account, 1, 0);
          if (response?.total >= 0) {
            setCollections(response.result);
          }
        } catch {
          console.error("Failed to fetchCollection");
        } finally {
          setLoading(false);
        }
      };
      loadCollections();
    }
  }, [account]);

  return { collections, loading };
};