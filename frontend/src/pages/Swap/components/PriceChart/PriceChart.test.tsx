import React, { act } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { PriceChart } from './PriceChart';
import '@testing-library/jest-dom';
import { vi } from 'vitest';

const mockSetData = vi.fn();
const mockUpdate = vi.fn();

// Mock function getStringAfterDot
vi.mock('helpers', () => ({
  getStringAfterDot: vi.fn((str: string) => {
    const parts = str.split('.');
    return parts[parts.length - 1];
  }),
}));

vi.mock('lightweight-charts', async () => {
  const actual = await import('lightweight-charts');

  return {
    ...actual,
    createChart: vi.fn(() => ({
      addSeries: vi.fn((type: any, options?: any) => {
        return {
          setData: mockSetData,
          update: mockUpdate,
          options: () => options || {},
          __type: type === 'CandlestickSeries' ? 'candlestick' : 'line',
        };
      }),
      remove: vi.fn(),
      resize: vi.fn(),
    })),
    LineSeries: 'LineSeries',
    CandlestickSeries: 'CandlestickSeries',
  };
});

const mockWebSocket = () => {
  const listeners: Record<string, Function[]> = {};
  return {
    addEventListener: vi.fn((type, cb) => {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(cb);
    }),
    removeEventListener: vi.fn((type, cb) => {
      listeners[type] = (listeners[type] || []).filter(fn => fn !== cb);
    }),
    dispatchMessage: (data: any) => {
      const event = { data: JSON.stringify(data) } as MessageEvent;
      console.log("Dispatching message:", data);
      listeners['message']?.forEach(fn => {
        console.log("Calling message listener with event:", event);
        fn(event);
      });
    },
  };
};

describe('PriceChart', () => {
  beforeEach(() => {
    mockSetData.mockClear();
    mockUpdate.mockClear();

    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
        text: () => Promise.resolve(''),
        headers: new Headers(),
      } as Response)
    ) as unknown as typeof fetch;
  });

  it('updates line chart when WebSocket receives new price (two tickers)', async () => {
    const mockSocket = mockWebSocket();

    // two tickers for creating line chart
    render(
      <PriceChart
        tickerA="dex.tokena"
        tickerB="dex.tokenb"
        timeframe="1m"
        socket={mockSocket as unknown as WebSocket}
      />
    );

    // wait when component init
    await waitFor(() => {
      expect(mockSetData).toHaveBeenCalled();
    });

    // clear mocks
    mockSetData.mockClear();
    mockUpdate.mockClear();

    const price = 123.4567;
    const timestamp = new Date().toISOString();

    const testMsg = {
      type: 'price',
      data: {
        tiker: 'TOKENA',
        price: price.toString(),
        timestamp,
      },
    };

    act(() => {
      mockSocket.dispatchMessage(testMsg);
    });

    await waitFor(() => {
      expect(mockUpdate).toHaveBeenCalledWith({
        time: Math.floor(new Date(timestamp).getTime() / 1000),
        value: price,
      });
    }, { timeout: 3000 });
  });

  it('updates candlestick chart when WebSocket receives new price (single ticker)', async () => {
    const mockSocket = mockWebSocket();

    // one valid ticker for creating candlestick chart, 2nd ticker is invalid 'cause it is 'eosio.token' and it will be filtered
    render(
      <PriceChart
        tickerA="dex.tokena"
        tickerB="eosio.token"
        timeframe="1m"
        socket={mockSocket as unknown as WebSocket}
      />
    );

    // Ждем инициализации
    await waitFor(() => {
      expect(mockSetData).toHaveBeenCalled();
    });

    const price = 200.1234;
    const timestamp = new Date().toISOString();

    const testMsg = {
      type: 'price',
      data: {
        tiker: 'TOKENA',
        price: price.toString(),
        timestamp,
      },
    };

    act(() => {
      mockSocket.dispatchMessage(testMsg);
    });

    await waitFor(() => {
      // for candlestick chart setData is called, not update
      expect(mockSetData).toHaveBeenCalledTimes(2); // 1st time when init, 2nd time when update
    });
  });

  it('creates line chart when both tickers are provided', async () => {
    const mockSocket = mockWebSocket();

    render(
      <PriceChart
        tickerA="dex.tokenA"
        tickerB="dex.tokenB"
        timeframe="1m"
        socket={mockSocket as unknown as WebSocket}
      />
    );

    // wait for component init
    await waitFor(() => {
      // check if setData was called for init two series
      expect(mockSetData).toHaveBeenCalled();
    });
  });

  it('displays updated price in legend after WebSocket message', async () => {
    const mockSocket = mockWebSocket();

    render(
      <PriceChart
        tickerA="dex.tokena"
        tickerB="dex.tokenb"
        timeframe="1m"
        socket={mockSocket as unknown as WebSocket}
      />
    );

    // wait for init
    await waitFor(() => {
      expect(mockSetData).toHaveBeenCalled();
    });

    // check that prices are not displayed initially (only ticker symbols)
    expect(screen.getByText(/● TOKENA/)).toBeInTheDocument();
    expect(screen.getByText(/● TOKENB/)).toBeInTheDocument();

    // initially, prices should not be displayed.
    expect(screen.queryByText(/: 123.4567/)).not.toBeInTheDocument();

    const price = 123.4567;
    const timestamp = new Date().toISOString();

    const testMsg = {
      type: 'price',
      data: {
        tiker: 'TOKENA',
        price: price.toString(),
        timestamp,
      },
    };

    act(() => {
      mockSocket.dispatchMessage(testMsg);
    });

    // wait for the price to update in the UI
    await waitFor(() => {
      // check that the price is displayed in the correct format
      expect(screen.getByText(/● TOKENA : 123.4567/)).toBeInTheDocument();
    });

    // check that the second ticker still has no price
    expect(screen.getByText(/● TOKENB$/)).toBeInTheDocument();
  });

  it('displays updated price in legend for single ticker (candlestick)', async () => {
    const mockSocket = mockWebSocket();

    render(
      <PriceChart
        tickerA="dex.tokena"
        tickerB=""
        timeframe="1m"
        socket={mockSocket as unknown as WebSocket}
      />
    );

    // wait for init
    await waitFor(() => {
      expect(mockSetData).toHaveBeenCalled();
    });

    // check that the price is not initially displayed
    expect(screen.getByText(/● TOKENA$/)).toBeInTheDocument();

    const price = 200.1234;
    const timestamp = new Date().toISOString();

    const testMsg = {
      type: 'price',
      data: {
        tiker: 'TOKENA',
        price: price.toString(),
        timestamp,
      },
    };

    act(() => {
      mockSocket.dispatchMessage(testMsg);
    });

    // wait for the price to update in the UI
    await waitFor(() => {
      // check that the price is displayed with the correct formatting (4 decimal places)
      expect(screen.getByText(/● TOKENA : 200.1234/)).toBeInTheDocument();
    });
  });

  it('updates price display when multiple WebSocket messages are received', async () => {
    const mockSocket = mockWebSocket();

    render(
      <PriceChart
        tickerA="dex.tokena"
        tickerB=""
        timeframe="1m"
        socket={mockSocket as unknown as WebSocket}
      />
    );

    // waiting for init
    await waitFor(() => {
      expect(mockSetData).toHaveBeenCalled();
    });

    // send the 1st message with the price
    const firstPrice = 100.1234;
    const firstTimestamp = new Date().toISOString();

    act(() => {
      mockSocket.dispatchMessage({
        type: 'price',
        data: {
          tiker: 'TOKENA',
          price: firstPrice.toString(),
          timestamp: firstTimestamp,
        },
      });
    });

    // check the first price
    await waitFor(() => {
      expect(screen.getByText(/● TOKENA : 100.1234/)).toBeInTheDocument();
    });

    // send a second message with the updated price
    const secondPrice = 150.5678;
    const secondTimestamp = new Date().toISOString();

    act(() => {
      mockSocket.dispatchMessage({
        type: 'price',
        data: {
          tiker: 'TOKENA',
          price: secondPrice.toString(),
          timestamp: secondTimestamp,
        },
      });
    });

    // check that the price has been updated
    await waitFor(() => {
      expect(screen.getByText(/● TOKENA : 150.5678/)).toBeInTheDocument();
    });

    // check that the old price is no longer displayed
    expect(screen.queryByText(/● TOKENA : 100.1234/)).not.toBeInTheDocument();
  });
});