import React, { useCallback, useEffect, useState } from "react";
import styles from "./NftCollections.module.sass";
import { Input } from "components/Input";
import { ReactComponent as SearchIcon } from "icons/searchIcon.svg";
import { CollectionCard } from "./components";
import { useNavigate } from "react-router-dom";
import { NFT_COLLECTION } from "../../constants";
import { Pagination } from "antd";
import { NftCollectionSearchItem, searchCollections } from "api/searchCollections";
import { debounce } from "lodash";

const LIMIT = 12;

export const NftCollectionsPage = () => {
  const navigate = useNavigate();

  const [collections, setCollections] = useState<NftCollectionSearchItem[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('');
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  const fetchCollections = async (queryString: string, pageNum: number) => {
    const offset = (pageNum - 1) * LIMIT;
    const response = await searchCollections("full", queryString, LIMIT, offset);
    setCollections(response.result);
    setTotal(response.total);
  };

  const debouncedSearch = useCallback(
    debounce((val: string) => {
      setPage(1);
      setQuery(val);
    }, 400),
    []
  );

  useEffect(() => {
    fetchCollections(query, page);
  }, [query, page]);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    debouncedSearch(e.target.value.trim());
  };

  const onPageChange = (pageNum: number) => {
    setPage(pageNum);
    window.scrollTo(0, 0);
  };

  return (
    <div className={styles.container}>
      <div className={styles.searchWrapper}>
        <h1 className={styles.title}>Collection</h1>

        <div className={styles.searchContainer}>
          <div className={styles.search}>
            <SearchIcon className={styles.searchIcon} />
            <Input
              value={inputValue}
              placeholder="Search Collections..."
              onChange={onInputChange}
            />
          </div>
        </div>
      </div>

      <div className={styles.list}>
        {collections?.map((item) => (
          <div key={item.cid} className={styles.listItem}>
            <CollectionCard
              title={item.cname}
              volume={item.volume}
              imageUrl={item.base64}
              onTitleClick={(e) => {
                e.preventDefault();
                navigate(`/${NFT_COLLECTION}/${item.cid}`);
                window.scrollTo(0, 0);
              }}
            />
          </div>
        ))}
      </div>

      <Pagination
        current={page}
        total={total}
        pageSize={LIMIT}
        showSizeChanger={false}
        onChange={onPageChange}
      />
    </div>
  );
};
