import React, { useEffect, useState, useCallback } from "react";
import styles from "./NftCollection.module.sass";
import { NFTItem } from "../Account/components/NFTTab/NFTItem";
import { useParams } from "react-router-dom";
import { Pagination } from "antd";
import { debounce } from "lodash";
import { searchTokens } from "api/searchTokens";
import { IResult } from "api/getNFT";
import { searchCollections } from "api/searchCollections";
import { Loader } from "components/Loader";

const PAGE_SIZE = 12;

export const NftCollectionPage = () => {
  const { id } = useParams();
  const [NFTs, setNFTs] = useState<IResult[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [NFTsLoading, setNFTsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [collectionData, setCollectionData] = useState({
    name: '',
    volume: 0,
    base64: ''
  })

  const fetchCollection = async () => {
    if (!id) return;
    try {
      const response = await searchCollections('cid', id, 1, 0)
      if (response?.total >= 0) {
        setCollectionData({
          name: response.result[0].cname,
          volume: response.result[0].volume,
          base64: response.result[0].base64
        });
      }
    } catch {
      console.error("Failed to fetchCollection");
    }
  };

  const fetchNfts = async (page: number) => {
    if (!id) return;

    setNFTsLoading(true);
    const offset = (page - 1) * PAGE_SIZE;
    try {
      const response = await searchTokens("cid", id, PAGE_SIZE, offset, 'desc', true, 'sell', '1');
      if (response.total >= 0) {
        setNFTs(response.result);
        setTotal(response.total);
        setCurrentPage(page);
      }
    } catch (err) {
      console.error("Failed to fetchNfts");
    } finally {
      setNFTsLoading(false);
    }
  };

  const debouncedFetchNfts = useCallback(debounce(fetchNfts, 300), [id]);

  useEffect(() => {
    if (id) {
      fetchCollection();
      debouncedFetchNfts(1);
    }
  }, [id]);

  const handlePageChange = (page: number) => {
    debouncedFetchNfts(page);
    window.scrollTo(0, 0)
  };

  const hasNFTs = total > 0;

  return (
    <div className={styles.container}>
      <div
        className={styles.heading}
        style={{
          background: `linear-gradient(180deg, rgba(0, 0, 0, 0) 45.81%, rgba(0, 0, 0, 0.7) 100%), url("data:image/png;base64,${collectionData.base64}")`
        }}
      >
        <div className={styles.name}>
          {collectionData.name}
        </div>

        <div className={styles.description}>
          <div className={styles.volume}>
            <div className={styles.title}>
              Volume
            </div>

            <div className={styles.value}>
              {collectionData.volume}
            </div>
          </div>
        </div>
      </div>

      {
        NFTsLoading ?
          <Loader /> : (
            hasNFTs &&
            <>
              <div className={styles.list}>
                {NFTs?.map((nft) => (
                  <NFTItem nft={nft} key={nft.tid} />
                ))}
              </div>
              <Pagination
                  showSizeChanger={false}
                  current={currentPage}
                  pageSize={PAGE_SIZE}
                  total={total}
                  onChange={handlePageChange}
              />
            </>
          )
      }

      {!NFTsLoading && !hasNFTs && <div>No NFTs</div>}
    </div>
  );
};
