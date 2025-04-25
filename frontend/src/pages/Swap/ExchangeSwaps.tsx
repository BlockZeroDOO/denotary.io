import styles from "./ExchangeSwaps.module.sass";
import { getTable } from "api/getTable";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "components/Button";
import { Input } from "components/Input";
import { Select } from 'antd';
import { useSelector } from "react-redux";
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
import { useNavigate } from "react-router-dom";
import { Config, ITableConfig, ITablePool, Pool } from "./ExchangeSwaps.types";
import { useAsync } from "hooks/useAsync";
import { createDecimalInputHandler } from "../../helpers/createDecimalInputHandler";
import { Label } from "./components";


export const ExchangeSwaps = () => {
  const navigate = useNavigate()

  const [pools, setPools] = useState<Pool[]>()
  const [config, setConfig] = useState<Config[]>()

  const [inputValue, setInputValue] = useState('')
  const [resultValue, setResultValue] = useState('')

  const [selectedPoolA, setSelectedPoolA] = useState<string>("eosio.token");
  const [selectedPoolB, setSelectedPoolB] = useState<string>("gf.bnb");

  const [error, setError] = useState('')
  const [openModal, setOpenModal] = useState(false)
  const [actionStatus, setActionStatus] = useState<'' | 'sent' | 'success' | 'canceled' | 'error'>('')

  const info = useSelector((state: RootState) => state.info.info)
  const isConnected = useSelector((state: RootState) => state.realtime.connected)
  const isTestnet = useSelector((state: RootState) => state.info.testnet)
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)

  const poolA = pools?.find(pool => pool.contract === selectedPoolA);
  const poolB = pools?.find(pool => pool.contract === selectedPoolB);

  const canSend = poolA && poolB && config && inputValue && inputValue.trim() !== ''

  const hasError = Boolean(error)
  const isExchangeButtonDisabled = !isConnected || hasError

  const [poolsResponse, poolsLoading, poolsError] = useAsync(async (): Promise<ITablePool> => {
    const response = await getTable("gf.dex", "pools", "gf.dex", "500");
    if ('error' in response && response.error) {
      console.error("Ошибка в getPools:", response)
      navigate('404');
    }
    return response as ITablePool;
  }, []);

  const [configResponse, configLoading, configError] = useAsync(async (): Promise<ITableConfig> => {
    const response = await getTable("gf.dex", "config", "gf.dex", "500");
    if ('error' in response && response.error) {
      console.error("Ошибка в getConfig:", configError)
      navigate('404');
    }
    return response as ITableConfig;
  }, []);

  useEffect(() => {
    if (poolsResponse) setPools(poolsResponse.rows);
  }, [poolsResponse]);

  useEffect(() => {
    if (configResponse) setConfig(configResponse.rows);
  }, [configResponse]);

  useEffect(() => {
    if (poolsError) console.error("Ошибка в getPools:", poolsError);
    if (configError) console.error("Ошибка в getConfig:", configError);
  }, [poolsError, configError]);


  const selectOptions = pools?.map((pool) => ({
    value: pool.contract,
    pool: pool,
    label:
      <Label
        imgSrc={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info?.network}/TOKEN_ICONS/${pool.contract}/${getStringAfterComma(pool.ticker)}.png`}
        text={getStringAfterComma(pool.ticker)}
      />
  }));

  const handlePoolChange = (type: 'A' | 'B') => (contract: string) => {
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
  };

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
  const account = localStorage.getItem('account')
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
          break

        default:
          setActionStatus('')
      }
    }
  }, [transactionResponse])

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
              Error: {transactionResponse.result.error}
            </p>
          </div>
        );
      default:
        return null;
    }
  }, [actionStatus, transactionResponse]);

  if (poolsLoading || configLoading) {
    return (
      <div className={styles.container}>
        Data is loading....
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        Exchange swaps
      </h1>

      <div className={styles.info}>
        <div className={styles.chartImg} />

        <div className={styles.exchangeWrapper}>
          <div className={styles.exchangeBox}>
            <div className={styles.youPay}>
              Вы платите
            </div>
            <div className={styles.priceAndList}>
              <div className={styles.inputWrapper}>
                <Input
                  value={inputValue}
                  className={styles.input}
                  onChange={handleInputChange}
                  placeholder='0.0000'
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
            {!isConnected && <p className={styles.error}>No connection to the wallet</p>}
            {/* TODO handle when backend ready*/}
            {/*<p className={styles.balance}>Баланс: 0,004567</p>*/}
          </div>

          <div className={styles.exchangeBox}>
            <div className={styles.youPay}>
              Вы получаете
            </div>
            <div className={styles.priceAndList}>
              <div className={styles.inputWrapper}>
                <Input
                  readOnly
                  value={resultValue}
                  className={styles.input}
                  onChange={() => {}}
                  placeholder='0.0000'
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

            {/* TODO handle when backend ready*/}
            {/*<p className={styles.balance}>Баланс: 0,004567</p>*/}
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

      <Modal open={openModal}>
        <ModalWindow
          onClose={() => setOpenModal(false)}
          title='Transaction status'
        >
          <div className={styles.modal}>
            {modalContent}
          </div>
        </ModalWindow>
      </Modal>
    </div>
  );
};