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
  HistogramData,
  HistogramSeries,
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
  data: { tiker: string; price: string; volume: number; timestamp: string };
}

const parseCandleTime = (iso: string): Time =>
  (Math.floor(new Date(iso).getTime() / 1000)) as Time;

const getIntervalStart = (timestamp: number, intervalSec: number): number =>
  Math.floor(timestamp / intervalSec) * intervalSec;

export const PriceChart: React.FC<PriceChartProps> = ({
  tickerA,
  tickerB,
  timeframe,
  socket,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const histogramContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const histogramChartRef = useRef<IChartApi | null>(null);
  const seriesMap = useRef<Record<string, ISeriesApi<'Candlestick' | 'Line'>>>({});
  const histogramSeriesMap = useRef<Record<string, ISeriesApi<'Histogram'>>>({});
  const candleDataMap = useRef<Record<string, CandlestickData[]>>({});
  const histogramDataMap = useRef<Record<string, HistogramData[]>>({});
  const [lastPrices, setLastPrices] = useState<Record<string, number>>({});
  const timeframeSec = useRef<number>(60);

  useEffect(() => {
    if (timeframe.endsWith('m')) {
      timeframeSec.current = parseInt(timeframe) * 60;
    } else if (timeframe.endsWith('h')) {
      timeframeSec.current = parseInt(timeframe) * 3600;
    } else if (timeframe.endsWith('d')) {
      timeframeSec.current = parseInt(timeframe) * 86400;
    }
  }, [timeframe]);

  const createCandlestickData = (raw: any[]): CandlestickData[] =>
    raw
      .map(c => ({
        time: parseCandleTime(c.time),
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      }))
      .sort((a, b) => (a.time as number) - (b.time as number));

  const createLineData = (raw: any[]): LineData[] =>
    raw
      .map(c => ({
        time: parseCandleTime(c.time),
        value: c.close,
      }))
      .sort((a, b) => (a.time as number) - (b.time as number));

  const createHistogramData = (raw: any[]): HistogramData[] =>
    raw
      .map(c => ({
        time: parseCandleTime(c.time),
        value: c.volume || 0,
      }))
      .sort((a, b) => (a.time as number) - (b.time as number));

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
          candleDataMap.current[ticker] = data;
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

  const addHistogramSeriesToChart = async (
    ticker: string,
    color: string
  ) => {
    try {
      const resp = await fetch(`${API_DEX_PRICES_BASE_URL}/${ticker}/${timeframe}`);
      const raw = await resp.json();

      const data = createHistogramData(raw);
      const series = histogramChartRef.current?.addSeries<'Histogram'>(HistogramSeries, {
        color: color,
        priceFormat: {
          type: 'volume',
        },
        priceScaleId: '',
      });

      if (series) {
        series.setData(data);
        histogramSeriesMap.current[ticker] = series;
        histogramDataMap.current[ticker] = data;
      }
    } catch (e) {
      console.error(`[PriceChart] histogram fetch error (${ticker}):`, e);
    }
  };

  useEffect(() => {
    if (!containerRef.current || !histogramContainerRef.current) return;

    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current && chartRef.current) {
        chartRef.current.resize(containerRef.current.clientWidth, 400);
      }
      if (histogramContainerRef.current && histogramChartRef.current) {
        histogramChartRef.current.resize(histogramContainerRef.current.clientWidth, 200);
      }
    });

    resizeObserver.observe(containerRef.current);
    resizeObserver.observe(histogramContainerRef.current);

    // creating main chart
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

    // creating histogram chart
    histogramChartRef.current = createChart(histogramContainerRef.current, {
      width: histogramContainerRef.current.clientWidth,
      height: 150,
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
      rightPriceScale: {
        scaleMargins: {
          top: 0.1,
          bottom: 0,
        },
      },
    });

    setTimeout(() => {
      if (containerRef.current && chartRef.current) {
        chartRef.current.resize(containerRef.current.clientWidth, 400);
      }
      if (histogramContainerRef.current && histogramChartRef.current) {
        histogramChartRef.current.resize(histogramContainerRef.current.clientWidth, 150);
      }
    }, 0);

    const tickers = [tickerA, tickerB]
      .filter(t => t !== 'eosio.token')
      .map(getStringAfterDot);

    const isSingle = tickers.length === 1;

    tickers.forEach((ticker, i) => {
      const color = isSingle
        ? { up: '#26a69a', down: '#c0392b' }
        : i === 0
          ? { line: '#26a69a' }
          : { line: '#8e44ad' };

      addSeriesToChart(ticker, isSingle, color);

      // add histogram for every ticker
      const histogramColor = i === 0 ? '#26a69a' : '#8e44ad';
      addHistogramSeriesToChart(ticker, histogramColor);
    });

    return () => {
      resizeObserver.disconnect();
      chartRef.current?.remove();
      histogramChartRef.current?.remove();
    };
  }, [tickerA, tickerB, timeframe]);

  useEffect(() => {
    if (!socket) return;

    const handler = (e: MessageEvent) => {
      try {
        const msg: PriceWsMessage = JSON.parse(e.data);

        if (msg.type === 'price') {
          const t = msg.data.tiker.toLowerCase();
          const p = parseFloat(msg.data.price);
          const volume = msg.data.volume;
          const ts = Math.floor(new Date(msg.data.timestamp).getTime() / 1000);
          const s = seriesMap.current[t];

          // update main chart
          if (s) {
            const isLine = (s as any).__type === 'line';
            if (isLine) {
              (s as ISeriesApi<'Line'>).update({ time: ts as Time, value: p });
            } else {
              const interval = timeframeSec.current;
              const candles = candleDataMap.current[t] || [];
              const last = candles[candles.length - 1];
              const intervalStart = getIntervalStart(ts, interval);

              if (!last || (last.time as number) < intervalStart) {
                const newCandle: CandlestickData = {
                  time: intervalStart as Time,
                  open: last?.close ?? p,
                  high: last?.close ?? p,
                  low: last?.close ?? p,
                  close: last?.close ?? p,
                };
                candleDataMap.current[t] = [...candles, newCandle];
                (s as ISeriesApi<'Candlestick'>).setData(candleDataMap.current[t]);
              } else {
                const updatedCandle: CandlestickData = {
                  ...last,
                  high: Math.max(last.high, p),
                  low: Math.min(last.low, p),
                  close: p,
                };
                candleDataMap.current[t] = [...candles.slice(0, -1), updatedCandle];
                (s as ISeriesApi<'Candlestick'>).setData(candleDataMap.current[t]);
              }
            }
            setLastPrices(prev => ({ ...prev, [t]: p }));
          }

          // update volumes histogram
          const histogramSeries = histogramSeriesMap.current[t];
          if (histogramSeries) {
            const histogramData = histogramDataMap.current[t] || [];
            const interval = timeframeSec.current;
            const intervalStart = getIntervalStart(ts, interval);
            const last = histogramData[histogramData.length - 1];

            if (!last || (last.time as number) < intervalStart) {
              const newHistogramData: HistogramData = {
                time: intervalStart as Time,
                value: volume,
              };
              histogramDataMap.current[t] = [...histogramData, newHistogramData];
              histogramSeries.setData(histogramDataMap.current[t]);
            } else {
              const updatedHistogramData: HistogramData = {
                ...last,
                value: last.value + volume,
              };
              histogramDataMap.current[t] = [...histogramData.slice(0, -1), updatedHistogramData];
              histogramSeries.setData(histogramDataMap.current[t]);
            }
          }
        }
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
          const price = lastPrices[t] !== undefined ? `: ${lastPrices[t].toFixed(4)}` : '';
          return (
            <span key={t} style={{ color, marginRight: 12 }}>
              ● {t.toUpperCase()} {price}
            </span>
          );
        })}
      </div>
      <div ref={histogramContainerRef} className={styles.histogramContainer} />
    </div>
  );
};