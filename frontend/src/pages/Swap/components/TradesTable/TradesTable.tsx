import type { TableColumnsType } from 'antd';
import { Table } from 'antd';
import { useEffect, useState } from 'react';
import styles from './TradesTable.module.sass';
import { getStringAfterDot } from 'helpers';
import { API_DEX_TRADES_BASE_URL } from 'constants/urls';
import { Tag, TagColor } from 'components/Tag';
import { v4 as uuidv4 } from 'uuid';
import { TIMEFRAMES } from "../../ExchangeSwaps";

interface TradeData {
  timestamp: string;
  side: string;
  amount_in: string;
  token_in: string;
  amount_out: string;
  token_out: string;
  id?: string;
}

interface TradesTableProps {
  tickerA: string;
  tickerB: string;
  timeframe: string;
  socket: WebSocket | null;
}

const processTicker = (ticker: string) => getStringAfterDot(ticker).toLowerCase();

export const TradesTable = ({ tickerA, tickerB, timeframe, socket }: TradesTableProps) => {
  const [tradesDataA, setTradesDataA] = useState<TradeData[]>([]);
  const [tradesDataB, setTradesDataB] = useState<TradeData[]>([]);
  const [loading, setLoading] = useState(false);

  const isTableAShowed = tickerA !== 'eosio.token';
  const isTableBShowed = tickerB !== 'eosio.token';

  useEffect(() => {
    const fetchTradesData = async (ticker: string, isA: boolean) => {
      if (!TIMEFRAMES.includes(timeframe)) return;

      try {
        setLoading(true);
        const processedTicker = processTicker(ticker);
        const response = await fetch(`${API_DEX_TRADES_BASE_URL}/${processedTicker}/${timeframe}`);
        let data = await response.json();
        data = data.map((item: any) => ({ ...item, id: uuidv4() }));

        if (isA) setTradesDataA(data);
        else setTradesDataB(data);
      } catch (e) {
        console.error('[fetchTradesData] Failed to fetch trades:', e);
      } finally {
        setLoading(false);
      }
    };

    if (isTableAShowed) fetchTradesData(tickerA, true);
    else setTradesDataA([]);

    if (isTableBShowed) fetchTradesData(tickerB, false);
    else setTradesDataB([]);
  }, [tickerA, tickerB, timeframe]);

  useEffect(() => {
    if (!socket) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type !== 'trade') return;

        const newTrade = { ...message.data, id: uuidv4() };
        const tokenIn = newTrade.token_in.toLowerCase();
        const tokenOut = newTrade.token_out.toLowerCase();
        const tickerALower = processTicker(tickerA);
        const tickerBLower = processTicker(tickerB);

        if (isTableAShowed && (tokenIn === tickerALower || tokenOut === tickerALower)) {
          setTradesDataA(prev => [newTrade, ...prev].slice(0, 100));
        }

        if (isTableBShowed && (tokenIn === tickerBLower || tokenOut === tickerBLower)) {
          setTradesDataB(prev => [newTrade, ...prev].slice(0, 100));
        }
      } catch (err) {
        console.error('[TradesTable] WebSocket message parse error', err);
      }
    };

    socket.addEventListener('message', handleMessage);
    return () => {
      socket.removeEventListener('message', handleMessage);
    };
  }, [socket, tickerA, tickerB]);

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
      render: (text) => <Tag color={text === 'buy' ? TagColor.Green : TagColor.Red} value={text} />,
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
      <h2>Trades</h2>

      {isTableAShowed && (
        <div className={styles.tableContainer}>
          <h3 className={styles.tickerTitle}>{getStringAfterDot(tickerA)}</h3>
          <Table
            columns={columns}
            dataSource={tradesDataA}
            rowKey="id"
            loading={loading}
            pagination={{ pageSize: 10, showSizeChanger: false }}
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
            rowKey="id"
            loading={loading}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            scroll={{ x: true }}
          />
        </div>
      )}
    </div>
  );
};