import React, { useEffect, useState } from "react";
import styles from "./MyNft.module.sass";
import nftTabStyles from "../Account/components/NFTTab/NFTTab.module.sass";
import { NFTItem } from "../Account/components/NFTTab/NFTItem";
import { Pagination } from "antd";
import { searchTokens } from "api/searchTokens";
import { IResult } from "api/getNFT";
import { Loader } from "components/Loader";
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { Card } from "components/Card";
import { Button } from "components/Button";
import { useNavigate } from "react-router-dom";
import { CREATE_NFT } from "../../constants";

const NFT_PAGE_SIZE = 11;

export const MyNftPage = () => {
  const isConnected = useSelector((state: RootState) => state.realtime.connected)
  const navigate = useNavigate()
  const account = localStorage.getItem('account')

  const [NFTsLoading, setNFTsLoading] = useState(false)
  const [NFTs, setNFTs] = useState<IResult[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const fetchNFTs = async (query: string, page: number) => {
    setNFTsLoading(true);
    const offset = (page - 1) * NFT_PAGE_SIZE;
    try {
      const response = await searchTokens('towner', query, NFT_PAGE_SIZE, offset);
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

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const goToCreateNft = () => navigate(`/${CREATE_NFT}`)

  useEffect(() => {
    if (account) fetchNFTs(account, currentPage);
  }, [account, currentPage]);

  const hasNFTs = total > 0;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>MY NFT</h1>

      {
        (!account || !isConnected) ?
          <div>Please connect to see your NFTs</div> :
          <>
            {
              NFTsLoading ?
                <Loader /> : (
                  hasNFTs &&
                  <>
                    <div className={styles.list}>
                      <div className={styles.createNftBlock}>
                        <Button
                          className={nftTabStyles.button}
                          onClick={goToCreateNft}
                        >
                          create NFT
                        </Button>
                      </div>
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

            {
              !NFTsLoading && !hasNFTs && (
                <Card className={nftTabStyles.noNFT}>
                  <p className={nftTabStyles.text}>You don't have any NFT yet</p>
                  <p className={nftTabStyles.text}>To create, click the button below</p>
                  <Button
                    className={nftTabStyles.button}
                    style={{
                      marginTop: '44px',
                      width: '216px'
                    }}
                    onClick={goToCreateNft}
                  >
                    create NFT
                  </Button>

                </Card>
              )
            }
          </>
      }
    </div>
  );
};
