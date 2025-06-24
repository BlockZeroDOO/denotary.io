import type { TableColumnsType } from 'antd';
import { Table } from 'antd';
import { useEffect, useState } from 'react';
import styles from "./TradesTable.module.sass";
import { getStringAfterDot } from "../../../../helpers";
import { API_DEX_TRADES_BASE_URL } from "../../../../constants/urls";
import { TIMEFRAMES } from "../../ExchangeSwaps";
import { Tag, TagColor } from "components/Tag";

interface TradeData {
  timestamp: string;
  side: string;
  amount_in: string;
  token_in: string;
  amount_out: string;
  token_out: string;
}

interface TradesTableProps {
  tickerA: string;
  tickerB: string;
  timeframe: string;
}


export const TradesTable = ({ tickerA, tickerB, timeframe }: TradesTableProps) => {
  const [tradesDataA, setTradesDataA] = useState<TradeData[]>([]);
  const [tradesDataB, setTradesDataB] = useState<TradeData[]>([]);
  const [loading, setLoading] = useState(false);

  const isTableAShowed = tickerA !== 'eosio.token';
  const isTableBShowed = tickerB !== 'eosio.token';

  const fetchTradesData = async (ticker: string, isA: boolean) => {
    if (!TIMEFRAMES.includes(timeframe)) {
      console.error('Invalid timeframe provided');
      return;
    }

    try {
      setLoading(true);
      const processedTicker = getStringAfterDot(ticker);
      const response = await fetch(
        `${API_DEX_TRADES_BASE_URL}/${processedTicker}/${timeframe}`
      );
      const data = await response.json();
      if (isA) {
        setTradesDataA(data);
      } else {
        setTradesDataB(data);
      }
    } catch (error) {
      console.error('Error fetching trades data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isTableAShowed) {
      fetchTradesData(tickerA, true);
    } else {
      setTradesDataA([]);
    }

    if (isTableBShowed) {
      fetchTradesData(tickerB, false);
    } else {
      setTradesDataB([]);
    }
  }, [tickerA, tickerB, timeframe]);

  const columns: TableColumnsType<TradeData> = [
    {
      title: 'Timestamp',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (text) => new Date(text).toLocaleString(),
    },
    {
      title: 'Side',
      dataIndex: 'side',
      key: 'side',
      render: (text) => {
        return (<Tag color={text === "buy" ? TagColor.Green : TagColor.Red} value={text} />)
      },
    },
    {
      title: 'Amount In',
      dataIndex: 'amount_in',
      key: 'amount_in',
    },
    {
      title: 'Token In',
      dataIndex: 'token_in',
      key: 'token_in',
    },
    {
      title: 'Amount Out',
      dataIndex: 'amount_out',
      key: 'amount_out',
    },
    {
      title: 'Token Out',
      dataIndex: 'token_out',
      key: 'token_out',
    },
  ];

  return (
    <div className={styles.tradesTableWrapper}>
      <h2>TRADES</h2>

      {isTableAShowed && (
        <div className={styles.tableContainer}>
          <h3 className={styles.tickerTitle}>{getStringAfterDot(tickerA)}</h3>
          <Table
            columns={columns}
            dataSource={tradesDataA}
            rowKey="timestamp"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: false,
              showTotal: () => null,
            }}
            scroll={{ x: true }}
          />
        </div>
      )}

      {isTableBShowed && (
        <div className={styles.tableContainer}>
          <h3 className={styles.tickerTitle}>{getStringAfterDot(tickerB)}</h3>
          <Table
            columns={columns}
            dataSource={tradesDataB}
            rowKey="timestamp"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: false,
              showTotal: () => null,
            }}
            scroll={{ x: true }}
          />
        </div>
      )}
    </div>
  );
};