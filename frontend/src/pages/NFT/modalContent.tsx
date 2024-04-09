import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from "dayjs";

import { hideModal } from "./NFT.slice";

import { Button, Input } from "../../components";
import { RootState } from "../../store";
import { clsx } from "../../library";
import { infoStorage } from "../../storage/info";

import styles from "./NFT.module.sass";

export const EditCollection = () => {
  const [collection, setCollection] = useState('')

  // const { sendAction } = useContext(WSContext) as any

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
      <Button
        onClick={() => {
          // sendAction({
          //   account: 'gf.nft',
          //   action: 'cnedit',
          //   actionData: {
          //     id: NFT?.cid,
          //     cname: collection,
          //     desc: NFT?.cdesc
          //   }
          // })
          dispatch(hideModal())
        }}
      >
        Save
      </Button>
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

export const Mdata = () => {
  const [edit, setEdit] = useState(false)
  const [mdata, setMdata] = useState('')

  // const { sendAction } = useContext(WSContext) as any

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
              // sendAction({
              //   account: 'gf.nft',
              //   action: 'setnftmdata',
              //   actionData: {
              //     id: NFT?.tid,
              //     mutables: mdata
              //   }
              // })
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

export const SellNft = () => {
  const [tokens, setTokens] = useState([])
  const [currentToken, setCurrentToken] = useState<IToken>(tokens[0])
  const [price, setPrice] = useState('')
  const [info] = infoStorage.useState();

  // const { sendAction } = useContext(WSContext) as any

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)

  const getTokens = async () => {
    const response = await fetch(`https://raw.githubusercontent.com/GlobalForceIO/wallet_config/${info.network}/config.json`)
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
          // sendAction({
          //     account: 'gf.nft',
          //     action: 'sellnft',
          //     actionData: {
          //       id: NFT?.tid,
          //       price: `${Number.parseFloat(price).toFixed(4)} ${currentToken.symbol}`,
          //       token: currentToken.contract
          //     }
          //   }
          // )
          dispatch(hideModal())
        }}
      >
        Save
      </Button>
    </div>
  )
}

export const StakeNft = () => {
  const [date, setDate] = useState<Dayjs | null>(dayjs())

  // const { sendAction } = useContext(WSContext) as any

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

      <Button
        onClick={() => {
          // sendAction({
          //   account: 'gf.nft',
          //   action: 'stakenft',
          //   actionData: {
          //     id: NFT?.tid,
          //     stake: 1,
          //     freezetime: date?.unix()
          //   }
          // })
          dispatch(hideModal())
        }}
      >
        Save
      </Button>
    </div>
  )
}

export const TransferNft = () => {
  const [owner, setOwner] = useState('')

  // const { sendAction } = useContext(WSContext) as any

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
      <Button
        onClick={() => {
          // sendAction({
          //   account: 'gf.nft',
          //   action: 'setnftowner',
          //   actionData: {
          //     id: NFT?.tid,
          //     owner
          //   }
          // })
          dispatch(hideModal())
        }}
      >
        Save
      </Button>
    </div>
  )
}
