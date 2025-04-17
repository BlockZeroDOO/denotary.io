import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from "dayjs";

import { Button, Input } from "components";
import { RootState } from "store";
import { clsx } from "library";

import { hideModal } from "./NFT.slice";

import styles from "./NFT.module.sass";

interface IModalProps {
  sendAction: (account: string, action: string, data: any) => void
}

export const EditCollection = ({ sendAction }: IModalProps) => {
  const [collection, setCollection] = useState('')

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)

  return (
    <div className={styles.modalContent}>
      <Input
        value={collection}
        placeholder='Collection name...'
        onChange={(e) => setCollection(e.target.value)}
        className={styles.input}
      />

      <div className={styles.buttonBox}>
        <Button onClick={() => dispatch(hideModal())}>
          Cancel
        </Button>

        <Button
          className={styles.actionButton}
          onClick={() => {
            sendAction(
              'gf.nft',
              'cnedit',
              {
                id: NFT?.cid,
                cname: collection,
                desc: NFT?.cdesc
              }
            )
            dispatch(hideModal())
          }}
        >
          Save
        </Button>
      </div>
    </div>
  )
}

export const Idata = ({ data }: { data: string }) => {
  return (
    <div className={styles.modalContent}>
      <div className={styles.bigText} style={{ marginBottom: '60px' }}>{data}</div>
    </div>
  )
}

export const Mdata = ({ sendAction }: IModalProps) => {
  const [edit, setEdit] = useState(false)
  const [mdata, setMdata] = useState('')

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)

  if (edit) {
    return (
      <div className={styles.modalContent}>
        <Input
          value={mdata}
          placeholder='M:data...'
          onChange={(e) => setMdata(e.target.value)}
          className={styles.input}
        />

        <div className={styles.buttonBox}>
          <Button onClick={() => setEdit(false)}>Cancel</Button>
          <Button
            onClick={() => {
              sendAction(
                'gf.nft',
                'setnftmdata',
                {
                  id: NFT?.tid,
                  mutables: mdata
                }
              )
              dispatch(hideModal())
            }}
          >
            Save
          </Button>
        </div>
      </div>
    )
  } else {
    return (
      <div className={clsx(styles.modalContent, styles.mdata)}>
        <div className={styles.bigText}>{NFT?.mdata}</div>
        <Button onClick={() => setEdit(true)}>Edit</Button>
      </div>
    )
  }
}

interface IToken {
  contract: string
  decimal: number
  symbol: string
  networks: string[]
}

export const SellNft = ({ sendAction }: IModalProps) => {
  const [tokens, setTokens] = useState([])
  const [currentToken, setCurrentToken] = useState<IToken>(tokens[0])
  const [price, setPrice] = useState('')

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)
  const info = useSelector((state: RootState) => state.info.info)

  const getTokens = async () => {
    const response = await fetch(`https://raw.githubusercontent.com/GlobalForceIO/wallet_config/${info?.network}/config.json`)
    const data = await response.json()
    setTokens(data.tokens)
    setCurrentToken(data.tokens[0])
  }

  useEffect(() => {
    getTokens()
  }, [])

  const handleChange = (event: SelectChangeEvent) => {
    const newCurrentToken = tokens.find((token: IToken) => token.symbol === event.target.value)

    if (newCurrentToken) {
      setCurrentToken(newCurrentToken)
    }
  };

  if (!currentToken) {
    return <></>
  }
  return (
    <div className={styles.modalContent}>
      <div className={styles.form}>
        <Select value={currentToken.symbol} onChange={handleChange}>
          {tokens.map((token: IToken) =>
            <MenuItem value={token.symbol} key={token.symbol}>{token.contract}</MenuItem>
          )}
        </Select>

        <Input
          value={price}
          placeholder='Price...'
          onChange={(e) => setPrice(e.target.value)}
          className={styles.input}
          type='number'
        />
      </div>

      <Button
        disabled={price === ''}
        onClick={() => {
          sendAction(
            'gf.nft',
            'sellnft',
            {
              id: NFT?.tid,
              price: `${Number.parseFloat(price).toFixed(4)} ${currentToken.symbol}`,
              token: currentToken.contract
            })
          dispatch(hideModal())
        }}
      >
        Save
      </Button>
    </div>
  )
}

export const StakeNft = ({ sendAction }: IModalProps) => {
  const [date, setDate] = useState<Dayjs | null>(dayjs())

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)

  return (
    <div className={styles.modalContent}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateTimePicker
          label="Choose date and time"
          onChange={(newValue: Dayjs | null) => setDate(newValue)}
        />
      </LocalizationProvider>

      <div className={styles.buttonBox}>
        <Button onClick={() =>  dispatch(hideModal())}>
          Cancel
        </Button>

        <Button
          className={styles.actionButton}
          onClick={() => {
            sendAction(
              'gf.nft',
              'stakenft',
              {
                id: NFT?.tid,
                stake: 1,
                freezetime: date?.unix()
              }
            )
            dispatch(hideModal())
          }}
        >
          Stake
        </Button>
      </div>
    </div>
  )
}

export const TransferNft = ({ sendAction }: IModalProps) => {
  const [owner, setOwner] = useState('')

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)

  return (
    <div className={styles.modalContent}>
      <Input
        value={owner}
        placeholder='New owner...'
        onChange={(e) => setOwner(e.target.value)}
        className={styles.input}
      />
      <div className={styles.buttonBox}>
        <Button
          onClick={() => dispatch(hideModal())}
        >
          Cancel
        </Button>

        <Button
          className={styles.actionButton}
          onClick={() => {
            sendAction(
              'gf.nft',
              'setnftowner',
              {
                id: NFT?.tid,
                owner
              }
            )
            dispatch(hideModal())
          }}
        >
          Transfer
        </Button>
      </div>
    </div>
  )
}
