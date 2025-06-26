import React, { useEffect, useRef, useState } from 'react';
import {
  createChart,
  CrosshairMode,
  IChartApi,
  ISeriesApi,
  Time,
  CandlestickData,
  LineData,
  LineSeries,
  CandlestickSeries,
} from 'lightweight-charts';
import { API_DEX_PRICES_BASE_URL } from 'constants/urls';
import { getStringAfterDot } from 'helpers';
import styles from './PriceChart.module.sass';

interface PriceChartProps {
  tickerA: string;
  tickerB: string;
  timeframe: string;
  socket: WebSocket | null;
}

interface PriceWsMessage {
  type: 'price';
  data: { tiker: string; price: string; timestamp: string };
}

const parseCandleTime = (iso: string): Time =>
  (Math.floor(new Date(iso).getTime() / 1000)) as Time;

export const PriceChart: React.FC<PriceChartProps> = ({
  tickerA,
  tickerB,
  timeframe,
  socket,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesMap = useRef<Record<string, ISeriesApi<'Candlestick' | 'Line'>>>({});
  const [lastPrices, setLastPrices] = useState<Record<string, number>>({});

  const createCandlestickData = (raw: any[]): CandlestickData[] =>
    raw.map(c => ({
      time: parseCandleTime(c.time),
      open: c.open,
      high: c.high,
      low: c.low,
      close: c.close,
    }));

  const createLineData = (raw: any[]): LineData[] =>
    raw.map(c => ({
      time: parseCandleTime(c.time),
      value: c.close,
    }));

  const addSeriesToChart = async (
    ticker: string,
    isCandlestick: boolean,
    color: { up?: string; down?: string; line?: string }
  ) => {
    try {
      const resp = await fetch(`${API_DEX_PRICES_BASE_URL}/${ticker}/${timeframe}`);
      const raw = await resp.json();

      if (isCandlestick && color.up && color.down) {
        const data = createCandlestickData(raw);
        const series = chartRef.current?.addSeries<'Candlestick'>(CandlestickSeries, {
          upColor: color.up,
          downColor: color.down,
          wickUpColor: color.up,
          wickDownColor: color.down,
          borderVisible: false,
          priceLineVisible: true,
          priceLineColor: color.up,
          priceLineWidth: 1,
        });
        if (series) {
          series.setData(data);
          seriesMap.current[ticker] = series;
        }
      }

      if (!isCandlestick && color.line) {
        const data = createLineData(raw);
        const series = chartRef.current?.addSeries<'Line'>(LineSeries, {
          color: color.line,
          lineWidth: 2,
        });
        if (series) {
          series.setData(data);
          seriesMap.current[ticker] = series;
        }
      }
    } catch (e) {
      console.error(`[PriceChart] fetch error (${ticker}):`, e);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current && chartRef.current) {
        chartRef.current.resize(containerRef.current.clientWidth, 400);
      }
    });

    resizeObserver.observe(containerRef.current);

    chartRef.current = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height: 400,
      layout: { background: { color: '#fff' }, textColor: '#000' },
      crosshair: { mode: CrosshairMode.Normal },
      grid: { vertLines: { color: '#eee' }, horzLines: { color: '#eee' } },
      localization: {
        locale: 'en-US',
        dateFormat: 'dd MMM yy',
      },
      timeScale: {
        timeVisible: true,
      },
    });

    setTimeout(() => {
      if (containerRef.current && chartRef.current) {
        chartRef.current.resize(containerRef.current.clientWidth, 400);
      }
    }, 0);

    const tickers = [tickerA, tickerB]
      .filter(t => t !== 'eosio.token')
      .map(getStringAfterDot);

    const isSingle = tickers.length === 1;

    tickers.forEach((ticker, i) => {
      const color = isSingle
        ? i === 0
          ? { up: '#26a69a', down: '#c0392b' }
          : { up: '#8e44ad', down: '#9b59b6' }
        : i === 0
          ? { line: '#26a69a' }
          : { line: '#8e44ad' };

      addSeriesToChart(ticker, isSingle, color);
    });

    return () => {
      resizeObserver.disconnect();
      chartRef.current?.remove();
    };
  }, [tickerA, tickerB, timeframe]);

  useEffect(() => {
    if (!socket) return;

    const handler = (e: MessageEvent) => {
      try {
        const msg: PriceWsMessage = JSON.parse(e.data);
        if (msg.type !== 'price') return;

        const t = msg.data.tiker.toLowerCase();
        const p = parseFloat(msg.data.price);
        const tm = parseCandleTime(msg.data.timestamp);
        const s = seriesMap.current[t];
        if (!s) return;

        const opts = s.options?.();
        if ('lineWidth' in opts) {
          (s as ISeriesApi<'Line'>).update({ time: tm, value: p });
        } else {
          (s as ISeriesApi<'Candlestick'>).update({ time: tm, open: p, high: p, low: p, close: p });
        }
        setLastPrices(prev => ({ ...prev, [t]: p }));
      } catch {
        console.error('[PriceChart] WS parsing error');
      }
    };

    socket.addEventListener('message', handler);
    return () => socket.removeEventListener('message', handler);
  }, [socket]);

  const tickers = [tickerA, tickerB].filter(t => t !== 'eosio.token').map(getStringAfterDot);

  return (
    <div className={styles.chartWrapper}>
      <div ref={containerRef} className={styles.chartContainer} />
      <div className={styles.legend}>
        {tickers.map((t, i) => {
          const color = i === 0 ? '#26a69a' : '#8e44ad';
          const price = lastPrices[t] ? `: ${lastPrices[t].toFixed(4)}` : '';
          return (
            <span key={t} style={{ color, marginRight: 12 }}>
              ● {t.toUpperCase()} {price}
            </span>
          );
        })}
      </div>
    </div>
  );
};
