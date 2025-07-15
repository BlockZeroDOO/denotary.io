import React, { useEffect, useState, useCallback } from "react";
import styles from "./NftMarket.module.sass";
import { Input } from "components/Input";
import { ReactComponent as SearchIcon } from "icons/searchIcon.svg";
import { useNavigate } from "react-router-dom";
import { MY_NFT, NFT_COLLECTION, NFT_COLLECTIONS } from "constants/routes";
import { NFTItem } from "../Account/components/NFTTab/NFTItem";
import ScrollContainer from "react-indiana-drag-scroll";
import { CollectionCard } from "../NftCollections/components";
import { Pagination } from "antd";
import { debounce } from "lodash";
import { NftCollectionSearchItem, searchCollections } from "api/searchCollections";
import { searchTokens } from "api/searchTokens";
import { IResult } from "api/getNFT";
import { Loader } from "components/Loader";
import { Button } from "components/Button";
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { nftMarket } from "api/nftMarket";

const NFT_COLLECTION_SLIDERS_NUM = 15;
const NFT_PAGE_SIZE = 12;

export const NftMarketPage = () => {
  const navigate = useNavigate();
  const isConnected = useSelector((state: RootState) => state.realtime.connected)

  const [collectionsLoading, setCollectionsLoading] = useState(false)
  const [NFTsLoading, setNFTsLoading] = useState(false)

  const [inputValue, setInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [collections, setCollections] = useState<NftCollectionSearchItem[]>();
  const [NFTs, setNFTs] = useState<IResult[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const fetchCollections = async () => {
    setCollectionsLoading(true);
    try {
      const response = await nftMarket(20, 0);
      if (response.error) {
        setCollections([])
        return
      }
      if (response?.total >= 0) {
        setCollections(response.result);
      }
    } catch {}
    finally {
      setCollectionsLoading(false)
    }
  };

  const fetchNFTs = async (query: string, page: number) => {
    setNFTsLoading(true);
    const offset = (page - 1) * NFT_PAGE_SIZE;
    try {
      const response = await searchTokens('full', query, NFT_PAGE_SIZE, offset, 'desc', true, 'sell', '1');
      if (response.error) {
        setNFTs([]);
        setTotal(0);
        return
      }
      if (response.total >= 0) {
        setNFTs(response.result);
        setTotal(response.total);
      }
    } catch {}
    finally {
      setNFTsLoading(false)
    }
  };

  const debouncedSearch = useCallback(
    debounce((val: string) => {
      setSearchQuery(val.trim());
      setCurrentPage(1);
    }, 300),
    []
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    debouncedSearch(e.target.value);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  useEffect(() => {
    fetchNFTs(searchQuery, currentPage);
  }, [searchQuery, currentPage]);

  const hasCollections = Boolean(collections?.length);
  const hasNFTs = total > 0;

  return (
    <div className={styles.container}>

      {
        isConnected && (
          <div className={styles.goToMyNFTBtn}>
            <Button onClick={() => navigate(`/${MY_NFT}`)}>
              Go to My NFT
            </Button>
          </div>
        )
      }

      <div className={styles.sliderBox}>
        <div className={styles.sliderHeader}>
          <h1 className={styles.title}>Collection</h1>
          {/*<a*/}
          {/*  className={styles.link}*/}
          {/*  href={NFT_COLLECTIONS}*/}
          {/*  onClick={(event) => {*/}
          {/*    event.preventDefault();*/}
          {/*    navigate(`/${NFT_COLLECTIONS}`);*/}
          {/*    window.scrollTo(0, 0);*/}
          {/*  }}*/}
          {/*>*/}
          {/*  View All*/}
          {/*</a>*/}
        </div>
      </div>

      {
        collectionsLoading ?
          <Loader /> :
            hasCollections &&
              <div className={styles.sliderContainer}>
                <ScrollContainer className={styles.slider} hideScrollbars>
                  {collections?.map((item) => (
                    <div key={item.cid} className={styles.slide}>
                      <CollectionCard
                        title={item.cname}
                        volume={item.volume}
                        imageUrl={item.base64}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/${NFT_COLLECTION}/${item.cid}`);
                          window.scrollTo(0, 0);
                        }}
                      />
                    </div>
                  ))}
                </ScrollContainer>
              </div>
      }

      {!collectionsLoading && !hasCollections && <div>No data available</div>}


      <div className={styles.searchWrapper}>
        <h1 className={styles.title}>NFT</h1>
        <div className={styles.searchContainer}>
          <div className={styles.search}>
            <SearchIcon className={styles.searchIcon} />
            <Input
              readOnly={NFTsLoading}
              value={inputValue}
              placeholder="Search NFTs..."
              onChange={handleInputChange}
            />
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
              pageSize={NFT_PAGE_SIZE}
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
