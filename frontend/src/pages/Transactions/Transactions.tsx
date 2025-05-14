import styles from "./TransactionsPage.module.sass";
import Search from "antd/lib/input/Search";
import { DatePicker, Pagination } from "antd";
import { Block } from "components/Block";
import { clsx } from "library/clsx";
import { Tag, TagColor } from "components/Tag";
import { useNavigate } from "react-router-dom";
import { getTransactions, IActionDetailed, Total } from "api/getActions";
import React, { useState, useEffect, useCallback } from "react";
import dayjs, { Dayjs } from "dayjs";

type TotalValue = Total["value"];

const formatDate = (date: Date | null | undefined, isEnd?: boolean): string | undefined => {
  if (!date || isNaN(date.getTime())) return undefined;

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const time = isEnd ? "23:59:59" : "00:00:00";

  return `${year}-${month}-${day}T${time}`;
};

// const formatDate = (date: Date | null | undefined): string | undefined => {
//   if (!date || isNaN(date.getTime())) return undefined;
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const day = String(date.getDate()).padStart(2, "0");
//   return `${year}-${month}-${day}T00:00:00`;
// };

export const TransactionsPage = () => {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState<IActionDetailed[]>();
  const [total, setTotal] = useState<TotalValue>(0);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [dateAfter, setDateAfter] = useState<Date | null>(null);
  const [dateBefore, setDateBefore] = useState<Date | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 20;

  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  const fetchData = useCallback(async () => {
    try {
      const safeDateAfter = formatDate(dateAfter, false);
      const safeDateBefore = formatDate(dateBefore, true);
      const skip = (currentPage - 1) * pageSize;

      const response = await getTransactions(
        "gf.usdt",
        pageSize,
        skip,
        debouncedSearch,
        safeDateAfter,
        safeDateBefore
      );

      setTotal(response.total.value);
      setTransactions(response.actions);
    } catch (e) {
      console.error("Error loading transactions", e);
    }
  }, [debouncedSearch, dateAfter, dateBefore, currentPage]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  useEffect(() => {
    fetchData();
  }, [debouncedSearch, dateAfter, dateBefore, currentPage, fetchData]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleDateAfterChange = (date: Dayjs | null) => {
    setDateAfter(date ? date.toDate() : null);
    setCurrentPage(1);
  };

  const handleDateBeforeChange = (date: Dayjs | null) => {
    setDateBefore(date ? date.toDate() : null);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isPageSizerShowed = total > 0

  return (
    <Block className={styles.wrapper}>
      <div className={styles.titleBox}>
        <h3 className={styles.title}>Transactions</h3>
      </div>

      <div className={styles.filtersBox}>
        <Search
          placeholder="Search"
          value={searchQuery}
          onChange={handleSearch}
          style={{ width: 250 }}
        />
        <DatePicker
          placeholder="Select date after"
          value={dateAfter ? dayjs(dateAfter) : null}
          onChange={handleDateAfterChange}
        />
        <DatePicker
          placeholder="Select date before"
          value={dateBefore ? dayjs(dateBefore) : null}
          onChange={handleDateBeforeChange}
        />
      </div>

      <div className={styles.container}>
        {
          transactions?.length === 0 && 'No results'
        }
        {transactions?.map((transaction) => ({
          name: transaction.trx_id,
          action: transaction.act.name ?? "unknown",
          data: transaction.act.data ?? {},
        })).map((item, idx) => (
          <div key={`${item.name}-${idx}`} className={styles.child}>
            <div className={clsx(styles.item, styles.name)}>
              <span className={styles.title}>Name</span>
              <a
                href={`/transaction/${item.name}`}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(`/transaction/${item.name}`);
                  window.scrollTo(0, 0);
                }}
                className={styles.link}
              >
                {item.name}
              </a>
            </div>

            <div className={styles.item}>
              <span className={styles.title}>Action Name</span>
              <span>
                <Tag color={TagColor.Red} value={item.action} />
              </span>
            </div>

            <div className={styles.item}>
              <span className={styles.title}>Data</span>
              <span className={styles.data}>{JSON.stringify(item.data)}</span>
            </div>
          </div>
        ))}
      </div>

      {
        isPageSizerShowed &&
          <div className={styles.paginationBox}>
            <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={total}
                onChange={handlePageChange}
                showSizeChanger={false}
                align="end"
            />
          </div>
      }
    </Block>
  );
};
