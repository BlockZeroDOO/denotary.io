import styles from "./ExchangeSwaps.module.sass";
import { getTable } from "api/getTable";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "components/Button";
import { Input } from "components/Input";
import { Progress, Select } from 'antd';
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "store/store";
import { DexConfig, Pool as ClassPool } from 'helpers/calcExchange';
import { clsx } from "library/clsx";
import { getSocket } from "utils/socket";
import { ReactComponent as WarningIcon } from 'icons/warningIcon.svg';
import { ReactComponent as CancelIcon } from 'icons/cancelIcon.svg';
import { ReactComponent as SuccessIcon } from 'icons/successIcon.svg';
import { ReactComponent as ErrorIcon } from 'icons/errorIcon.svg';
import { Modal } from "@mui/material";
import { ModalWindow } from "components/Modal";
import { getStringAfterComma } from "../../helpers";
import { Config, Pool } from "./ExchangeSwaps.types";
import { createDecimalInputHandler } from "../../helpers/createDecimalInputHandler";
import { Label, TradesTable } from "./components";
import { getTokens, ITokenInfo } from "api/getTokens";
import { getStake, IStake } from "api/getStake";
import { clearTransactionResponse } from "store/realtime.slice";
import { useWebSocketHistoryListener } from "hooks/useWebSocketHistoryListener";
import { PriceChart } from "./components/PriceChart";

export const TIMEFRAMES = ['1m', '5m', '15m', '30m', '1h', '4h', '12h', '1d', '3d', '1w', '2w', '1mo', '3mo', '6mo', '1y']

const parseBalanceAmount = (balanceStr: string): number => {
  if (!balanceStr) return 0;
  const amount = parseFloat(balanceStr.split(' ')[0]);
  return isNaN(amount) ? 0 : amount;
};

const getAccurateAmount = (
  balance: number,
  stake: number
) => {
  // 4 is precision from tokens request for GFL
  const factor = Math.pow(10, 4)
  const balanceInt = Math.round(balance * factor);
  const stakeInt = stake * factor;
  const resultInt = balanceInt - stakeInt;
  return resultInt / factor;
}

export const ExchangeSwaps = () => {
  const timerSec = 15;
  const refreshInterval = timerSec * 1000;

  const [pools, setPools] = useState<Pool[]>()
  const [config, setConfig] = useState<Config[]>()
  const [balances, setBalances] = useState<ITokenInfo[]>()
  const [stake, setStake] = useState<IStake>()

  const [timeLeft, setTimeLeft] = useState(timerSec)
  const [updateProgress, setUpdateProgress] = useState(100)

  const [inputValue, setInputValue] = useState('')
  const [resultValue, setResultValue] = useState('')

  const [selectedPoolA, setSelectedPoolA] = useState<string>("eosio.token")
  const [selectedPoolB, setSelectedPoolB] = useState<string>("gf.bnb")

  const [timeframe, setTimeframe] = useState('1d');

  const [error, setError] = useState('')
  const [openModal, setOpenModal] = useState(false)
  const [actionStatus, setActionStatus] = useState<'' | 'sent' | 'success' | 'canceled' | 'error'>('')

  const dispatch = useDispatch()

  const wsRef = useRef<WebSocket | null>(null);
  const handleWsMessage = useCallback(() => {}, []);

  useWebSocketHistoryListener(handleWsMessage, wsRef);

  const info = useSelector((state: RootState) => state.info.info)
  const isConnected = useSelector((state: RootState) => state.realtime.connected)
  const isTestnet = useSelector((state: RootState) => state.info.testnet)
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)

  const account = localStorage.getItem('account')

  const poolA = pools?.find(pool => pool.contract === selectedPoolA)
  const poolB = pools?.find(pool => pool.contract === selectedPoolB)

  const balanceA = balances?.find(balance => balance.contract === selectedPoolA)
  const balanceB = balances?.find(balance => balance.contract === selectedPoolB)

  const stakeForGfl = stake?.staked ?? 0

  const balanceAAmount = parseBalanceAmount(balanceA?.amount ?? "")
  const balanceBAmount = parseBalanceAmount(balanceB?.amount ?? "")

  const balanceACalculatedWithStake = useMemo(() => {
    return selectedPoolA === "eosio.token"
      ? getAccurateAmount(balanceAAmount, stakeForGfl)
      : balanceAAmount;
  }, [balanceAAmount, stakeForGfl, selectedPoolA]);

  const balanceBCalculatedWithStake = useMemo(() => {
    return selectedPoolB === "eosio.token"
      ? getAccurateAmount(balanceBAmount, stakeForGfl)
      : balanceBAmount;
  }, [balanceBAmount, stakeForGfl, selectedPoolB]);

  const isBalanceExceeded = inputValue && balanceA
    ? parseFloat(inputValue) > balanceACalculatedWithStake
    : false;

  const canSend = poolA && poolB && config && inputValue && inputValue.trim() !== '' && !isBalanceExceeded;

  const hasError = Boolean(error) || isBalanceExceeded;
  const isExchangeButtonDisabled = !isConnected || hasError;

  const fetchData = useCallback(async (withInterval = false) => {
    try {
      const poolsResponse = await getTable("gf.dex", "pools", "gf.dex", "500");
      if (!('error' in poolsResponse)) {
        setPools(poolsResponse.rows);
      } else {
        console.error("error while fetching getTable pools");
      }

      const configResponse = await getTable("gf.dex", "config", "gf.dex", "500");
      if (!('error' in configResponse)) {
        setConfig(configResponse.rows);
      } else {
        console.error("error while fetching getTable config");
      }

      if (isConnected && account) {
        const tokensResponse = await getTokens(`${account}`);
        if (!('error' in tokensResponse)) {
          setBalances(tokensResponse.tokens);
        } else {
          console.error("error while fetching getTokens");
        }

        const stakeResponse = await getStake(`${account}`);
        if (!('error' in stakeResponse)) {
          setStake(stakeResponse)
        } else {
          console.error("error while fetching getStake");
        }
      }
    } catch (error) {
      console.error("error while fetching data:", error);
    } finally {
      if (withInterval) {
        setTimeLeft(timerSec);
        setUpdateProgress(100);
      }
    }
  }, [isConnected, account]);

  useEffect(() => {
    setSelectedPoolB(isTestnet ? "testdextknaa" : "gf.bnb");
  }, [isTestnet]);

  useEffect(() => {
    fetchData();

    if (!isConnected) return;

    const intervalId = setInterval(() => {
      fetchData(true);
    }, refreshInterval);

    return () => clearInterval(intervalId);
  }, [fetchData, refreshInterval, isConnected]);

  useEffect(() => {
    if (!isConnected) return;

    if (timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
      setUpdateProgress(prev => {
        const newProgress = prev - (100 / timerSec);
        return newProgress > 0 ? newProgress : 0;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, isConnected]);

  const selectOptions = useMemo(() => {
    return pools?.map((pool) => ({
      value: pool.contract,
      pool: pool,
      label: (
        <Label
          imgSrc={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info?.network}/TOKEN_ICONS/${pool.contract}/${getStringAfterComma(pool.ticker)}.png`}
          text={getStringAfterComma(pool.ticker)}
        />
      )
    }));
  }, [pools, info?.network]);

  const selectTimeframeOptions = TIMEFRAMES?.map((item) => ({
    value: item,
    label: item
  }));

  const handlePoolChange = useCallback((type: 'A' | 'B') => (contract: string) => {
    if (type === 'A') {
      setSelectedPoolA(prevA => {
        if (contract === selectedPoolB) {
          setSelectedPoolB(prevA);
          return selectedPoolB;
        }
        return contract;
      });
    } else {
      setSelectedPoolB(prevB => {
        if (contract === selectedPoolA) {
          setSelectedPoolA(prevB);
          return selectedPoolA;
        }
        return contract;
      });
    }
  }, [selectedPoolA, selectedPoolB]);

  useEffect(() => {
    if (!canSend) {
      setResultValue('');
      setError('');
      return;
    }

    try {
      const contract = new ClassPool(poolA, isTestnet);
      const memo = poolB.contract === "eosio.token" ? null : new ClassPool(poolB, isTestnet);
      const eosioData = pools?.find((pool) => pool.contract === 'eosio.token');
      const eosio = new ClassPool(eosioData!, isTestnet);
      const precisionCount = Number(poolA.ticker.split(',')[0]);
      const quantity = `${Number(inputValue).toFixed(precisionCount)} ${poolA.ticker.split(',')[1]}`;
      const dexConfig = new DexConfig(BigInt(config[0].version), config[0].percent);

      const resExchange = ClassPool.calcExchange(contract, memo, eosio, quantity, dexConfig);
      const result = resExchange[resExchange.length - 1].result.toString().split(' ')[0];
      setResultValue(result);
      setError('');
    } catch(err) {
      setError(err?.toString() || '');
    }
  }, [poolA, poolB, config, inputValue, isTestnet, pools, canSend]);

  const handleInputChange = useCallback(
    createDecimalInputHandler(
      setInputValue,
      poolA ? Number(poolA.ticker.split(',')[0]) : undefined,
      4
    ),
    [poolA]
  );

  const socket = getSocket()
  const contract = poolA?.contract
  const precisionCount = Number(poolA?.ticker.split(',')[0])
  const fixedInputValue = Number(inputValue).toFixed(precisionCount)
  const quantity = fixedInputValue + " " + poolA?.ticker.split(',')[1]
  const memo = poolB?.contract === 'eosio.token' ? '' : poolB?.contract
  const symbol = poolA?.ticker.split(',')[1]

  const socketData = JSON.stringify({
    action: 'transaction',
    status: 'request',
    args: {
      account: contract,
      name: 'transfer',
      data: {
        from: account,
        to: 'gf.dex',
        quantity: quantity,
        memo: memo,
        amount: Number(inputValue),
        symbol: symbol,
      }
    },
    result: {}
  })

  const handleExchangeButton = () => {
    if (canSend) {
      socket?.send(socketData)
      setActionStatus('sent')
      setOpenModal(true)
    }
  }

  useEffect(() => {
    if (transactionResponse) {
      switch (transactionResponse.status) {
        case 'rejected':
          setActionStatus('canceled')
          setOpenModal(true)
          break
        case 'errorChain':
          setActionStatus('error')
          setOpenModal(true)
          break
        case 'success':
          setActionStatus('success')
          setOpenModal(true)
          fetchData()
          break
        default:
          setActionStatus('')
      }
      dispatch(clearTransactionResponse())
    }
  }, [transactionResponse, fetchData])

  const modalContent = useMemo(() => {
    switch (actionStatus) {
      case 'sent':
        return (
          <div className={styles.actionResponse}>
            <WarningIcon className={styles.iconResponse}/>
            <p className={styles.textResponse}>Check your phone</p>
          </div>
        );
      case 'canceled':
        return (
          <div className={styles.actionResponse}>
            <CancelIcon className={styles.iconResponse}/>
            <p className={styles.textResponse}>Canceled</p>
          </div>
        );
      case 'success':
        return (
          <div className={styles.actionResponse}>
            <SuccessIcon className={styles.iconResponse}/>
            <p className={styles.textResponse}>Thanks</p>
          </div>
        );
      case 'error':
        return (
          <div className={styles.actionResponse}>
            <ErrorIcon className={styles.iconResponse}/>
            <p className={clsx(styles.textResponse, styles.error)}>
              Error: {transactionResponse?.result?.error ?? "Unknown error"}
            </p>
          </div>
        );
      default:
        return null;
    }
  }, [actionStatus, transactionResponse]);

  if (!pools || !config) {
    return (
      <div className={styles.container}>
        There is no data, try again later
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Exchange swaps</h1>

      {
        !isTestnet && (
          <Select
            value={timeframe}
            size="large"
            style={{ width: '150px', height: '48px' }}
            onChange={setTimeframe}
            options={selectTimeframeOptions}
            optionFilterProp="label"
            labelInValue={false}
          />
        )
      }

      <div className={styles.info}>
        {
          isTestnet ?
            <div className={styles.chartImg} /> :
            <PriceChart
              tickerA={selectedPoolA}
              tickerB={selectedPoolB}
              timeframe={timeframe}
              socket={wsRef.current}
            />
        }

        <div className={styles.exchangeWrapper}>
          <div className={styles.exchangeBox}>
            <div className={styles.youPay}>You pay</div>
            <div className={styles.priceAndList}>
              <div className={styles.inputWrapper}>
                <Input
                  value={inputValue}
                  className={styles.input}
                  onChange={handleInputChange}
                  placeholder="0.0000"
                  type="text"
                  inputMode="decimal"
                />
              </div>

              <div className={styles.list}>
                <Select
                  value={selectedPoolA}
                  className={styles.listlist}
                  size="large"
                  style={{ width: '150px', height: '48px' }}
                  onChange={handlePoolChange('A')}
                  options={selectOptions}
                  optionFilterProp="label"
                  labelInValue={false}
                />
              </div>
            </div>

            {error && <p className={styles.error}>{error}</p>}
            {isBalanceExceeded && <p className={styles.error}>Insufficient balance</p>}
            {!isConnected && <p className={styles.error}>No connection to the wallet</p>}

            {isConnected && (
              <div className={styles.balance}>
                {`Balance: ${balanceACalculatedWithStake}`}
                <Progress
                  type="circle"
                  percent={updateProgress}
                  format={() => `${timeLeft}`}
                  size={34}
                  status="active"
                  strokeColor="#bbbbbb"
                  trailColor="#f0f0f0"
                  strokeWidth={10}
                />
              </div>
            )}
          </div>

          <div className={styles.exchangeBox}>
            <div className={styles.youPay}>You get</div>
            <div className={styles.priceAndList}>
              <div className={styles.inputWrapper}>
                <Input
                  readOnly
                  value={resultValue}
                  className={styles.input}
                  onChange={() => {}}
                  placeholder="0.0000"
                />
              </div>

              <div className={styles.list}>
                <Select
                  value={selectedPoolB}
                  size="large"
                  style={{ width: '150px', height: '48px' }}
                  onChange={handlePoolChange('B')}
                  options={selectOptions}
                  optionFilterProp="label"
                  labelInValue={false}
                />
              </div>
            </div>

            {isConnected && (
              <div className={styles.balance}>
                {`Balance: ${balanceBCalculatedWithStake}`}
                <Progress
                  type="circle"
                  percent={updateProgress}
                  format={() => `${timeLeft}`}
                  size={34}
                  status="active"
                  strokeColor="#bbbbbb"
                  trailColor="#f0f0f0"
                  strokeWidth={10}
                />
              </div>
            )}
          </div>

            <Button
              disabled={isExchangeButtonDisabled}
              className={clsx(styles.button, [styles.disabled, isExchangeButtonDisabled])}
              onClick={handleExchangeButton}
            >
              Exchange
            </Button>
        </div>
      </div>

      {
        !isTestnet && (
          <TradesTable
            tickerA={selectedPoolA}
            tickerB={selectedPoolB}
            timeframe={timeframe}
            socket={wsRef.current}
          />
        )
      }

      <Modal open={openModal}>
        <ModalWindow
          onClose={() => setOpenModal(false)}
          title="Transaction status"
        >
          <div className={styles.modal}>
            {modalContent}
          </div>
        </ModalWindow>
      </Modal>
    </div>
  );
};