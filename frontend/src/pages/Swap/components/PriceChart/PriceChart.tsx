import React, { useEffect, useRef, useState } from 'react';
import Highcharts from 'highcharts/highstock';
import HighchartsReact from 'highcharts-react-official';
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

const parseCandleTime = (iso: string): number =>
  new Date(iso).getTime();

const getIntervalStart = (timestamp: number, intervalSec: number): number =>
  Math.floor(timestamp / intervalSec) * intervalSec;

export const PriceChart: React.FC<PriceChartProps> = ({
  tickerA,
  tickerB,
  timeframe,
  socket,
}) => {
  const chartRef = useRef<HighchartsReact.RefObject>(null);
  const candleDataMap = useRef<Record<string, number[][]>>({});
  const volumeDataMap = useRef<Record<string, number[][]>>({});
  const [lastPrices, setLastPrices] = useState<Record<string, number>>({});
  const timeframeSec = useRef<number>(60);
  const [chartOptions, setChartOptions] = useState<Highcharts.Options>({});

  useEffect(() => {
    if (timeframe.endsWith('m')) {
      timeframeSec.current = parseInt(timeframe) * 60;
    } else if (timeframe.endsWith('h')) {
      timeframeSec.current = parseInt(timeframe) * 3600;
    } else if (timeframe.endsWith('d')) {
      timeframeSec.current = parseInt(timeframe) * 86400;
    }
  }, [timeframe]);

  const createCandlestickData = (raw: any[]): number[][] =>
    raw
      .map(c => [
        parseCandleTime(c.time),
        c.open,
        c.high,
        c.low,
        c.close,
      ])
      .sort((a, b) => a[0] - b[0]);

  const createLineData = (raw: any[]): number[][] =>
    raw
      .map(c => [
        parseCandleTime(c.time),
        c.close,
      ])
      .sort((a, b) => a[0] - b[0]);

  const createVolumeData = (raw: any[]): number[][] =>
    raw
      .map(c => [
        parseCandleTime(c.time),
        c.volume || 0,
      ])
      .sort((a, b) => a[0] - b[0]);

  const fetchDataAndUpdateChart = async () => {
    const tickers = [tickerA, tickerB]
      .filter(t => t !== 'eosio.token')
      .map(getStringAfterDot);

    const isSingle = tickers.length === 1;
    const series: Highcharts.SeriesOptionsType[] = [];

    try {
      for (const [i, ticker] of tickers.entries()) {
        const resp = await fetch(`${API_DEX_PRICES_BASE_URL}/${ticker}/${timeframe}`);
        const raw = await resp.json();

        const color = i === 0 ? '#26a69a' : '#8e44ad';

        if (isSingle) {
          // Для одного тикера показываем свечи
          const candleData = createCandlestickData(raw);
          candleDataMap.current[ticker] = candleData;

          series.push({
            type: 'candlestick',
            name: ticker.toUpperCase(),
            data: candleData,
            yAxis: 0,
            color: '#c0392b',
            upColor: '#26a69a',
            lineColor: '#26a69a',
            upLineColor: '#26a69a',
            tooltip: {
              valueDecimals: 4,
            },
          });
        } else {
          // Для двух тикеров показываем линии
          const lineData = createLineData(raw);
          candleDataMap.current[ticker] = lineData;

          series.push({
            type: 'line',
            name: ticker.toUpperCase(),
            data: lineData,
            yAxis: 0,
            color: color,
            lineWidth: 2,
            tooltip: {
              valueDecimals: 4,
            },
          });
        }

        // Добавляем объемы для каждого тикера
        const volumeData = createVolumeData(raw);
        volumeDataMap.current[ticker] = volumeData;

        series.push({
          type: 'column',
          name: `${ticker.toUpperCase()} Volume`,
          data: volumeData,
          yAxis: 1,
          color: color,
          tooltip: {
            valueDecimals: 0,
          },
        });
      }

      const options: Highcharts.Options = {
        chart: {
          height: 600,
          backgroundColor: '#fff',
          borderRadius: 14
        },
        title: {
          text: undefined,
        },
        xAxis: {
          type: 'datetime',
          crosshair: true,
        },
        yAxis: [
          {
            // Основная ось для цен
            labels: {
              align: 'right',
              x: -3,
            },
            title: {
              text: 'Price',
            },
            height: '60%',
            lineWidth: 2,
            resize: {
              enabled: true,
            },
          },
          {
            // Вторая ось для объемов
            labels: {
              align: 'right',
              x: -3,
            },
            title: {
              text: 'Volume',
            },
            top: '65%',
            height: '35%',
            offset: 0,
            lineWidth: 2,
          },
        ],
        legend: {
          enabled: false,
        },
        plotOptions: {
          candlestick: {
            lineColor: '#404048',
          },
          column: {
            pointPadding: 0,
            borderWidth: 0,
            groupPadding: 0,
            shadow: false,
          },
        },
        series: series,
        rangeSelector: {
          enabled: false,
        },
        navigator: {
          enabled: false,
        },
        scrollbar: {
          enabled: false,
        },
        credits: {
          enabled: false,
        },
        tooltip: {
          shared: true,
          split: false,
        },
      };

      setChartOptions(options);
    } catch (e) {
      console.error('[PriceChart] fetch error:', e);
    }
  };

  useEffect(() => {
    fetchDataAndUpdateChart();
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
          const ts = new Date(msg.data.timestamp).getTime();
          const chart = chartRef.current?.chart;

          if (chart) {
            // Обновляем цены
            const priceSeries = chart.series.find(s =>
              s.name === t.toUpperCase() &&
              (s.type === 'candlestick' || s.type === 'line')
            );

            if (priceSeries) {
              const interval = timeframeSec.current * 1000;
              const intervalStart = getIntervalStart(ts, interval);
              const existingData = candleDataMap.current[t] || [];
              const lastPoint = existingData[existingData.length - 1];

              if (priceSeries.type === 'candlestick') {
                if (!lastPoint || lastPoint[0] < intervalStart) {
                  const newCandle = [
                    intervalStart,
                    lastPoint ? lastPoint[4] : p,
                    lastPoint ? lastPoint[4] : p,
                    lastPoint ? lastPoint[4] : p,
                    lastPoint ? lastPoint[4] : p,
                  ];
                  candleDataMap.current[t] = [...existingData, newCandle];
                  priceSeries.addPoint(newCandle, true, existingData.length > 1000);
                } else {
                  const updatedCandle = [
                    lastPoint[0],
                    lastPoint[1],
                    Math.max(lastPoint[2], p),
                    Math.min(lastPoint[3], p),
                    p,
                  ];
                  candleDataMap.current[t] = [...existingData.slice(0, -1), updatedCandle];
                  priceSeries.removePoint(priceSeries.data.length - 1, false);
                  priceSeries.addPoint(updatedCandle, true);
                }
              } else {
                priceSeries.addPoint([ts, p], true, existingData.length > 1000);
              }

              setLastPrices(prev => ({ ...prev, [t]: p }));
            }

            // Обновляем объемы
            const volumeSeries = chart.series.find(s =>
              s.name === `${t.toUpperCase()} Volume`
            );

            if (volumeSeries) {
              const interval = timeframeSec.current * 1000;
              const intervalStart = getIntervalStart(ts, interval);
              const existingVolumeData = volumeDataMap.current[t] || [];
              const lastVolumePoint = existingVolumeData[existingVolumeData.length - 1];

              if (!lastVolumePoint || lastVolumePoint[0] < intervalStart) {
                const newVolumePoint = [intervalStart, volume];
                volumeDataMap.current[t] = [...existingVolumeData, newVolumePoint];
                volumeSeries.addPoint(newVolumePoint, true, existingVolumeData.length > 1000);
              } else {
                const updatedVolumePoint = [lastVolumePoint[0], lastVolumePoint[1] + volume];
                volumeDataMap.current[t] = [...existingVolumeData.slice(0, -1), updatedVolumePoint];
                volumeSeries.removePoint(volumeSeries.data.length - 1, false);
                volumeSeries.addPoint(updatedVolumePoint, true);
              }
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
      <HighchartsReact
        highcharts={Highcharts}
        constructorType={'stockChart'}
        options={chartOptions}
        ref={chartRef}
        style={{ borderRadius: '10px' }}
      />
      <div className={styles.legend}>
        {tickers.map((t, i) => {
          const color = i === 0 ? '#26a69a' : '#8e44ad';
          const price = lastPrices[t] !== undefined ? `: ${lastPrices[t].toFixed(4)}` : '';
          return (
            <div
              className={styles.block}
              key={t}
              style={{ color }}>
              <div
                className={styles.item}
                style={{ backgroundColor: color }} />
              <div>
                {t.toUpperCase()} {price}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};