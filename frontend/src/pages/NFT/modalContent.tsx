import React, { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from "dayjs";

import { hideModal } from "./NFT.slice";
import { tokens } from "./utils";

import { Button, Input } from "../../components";
import { RootState } from "../../store/store";
import { clsx } from "../../library";
import { WSContext } from "../../App";

import styles from "./NFT.module.sass";

export const EditCollection = () => {
  const [collection, setCollection] = useState('')

  const { sendAction } = useContext(WSContext) as any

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
          sendAction({
            account: 'gf.nft',
            action: 'cnedit',
            actionData: {
              id: NFT?.cid,
              cname: collection,
              desc: NFT?.cdesc
            }
          })
          dispatch(hideModal())
        }}
      >
        Save
      </Button>
    </div>
  )
}

const bigText = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pretium eu erat vitae eleifend. Mauris sed erat nisi. In rhoncus eleifend magna, in gravida tellus ullamcorper et. Nullam venenatis quis orci quis vulputate. Vestibulum ac magna at sem varius condimentum sed at mi. Donec posuere mauris nec egestas lobortis. In hac habitasse platea dictumst.Nullam euismod elit cursus, aliquet nisi ut, luctus lectus. Maecenas ac lobortis tellus. Vivamus auctor lorem ut dolor mattis, in consequat massa ultricies. Ut sagittis ac neque in blandit. Quisque tincidunt, erat a ornare tincidunt, enim ex fringilla mi, vehicula congue sem metus id ligula. Interdum et malesuada fames ac ante ipsum primis in faucibus. Quisque placerat fringilla neque, eget efficitur leo ullamcorper eu.Mauris sed aliquam felis. Aenean elit dui, porttitor non semper at, auctor eget augue. Pellentesque finibus blandit lobortis. In id diam ut orci interdum venenatis vestibulum a tortor. Suspendisse sit amet turpis tempor, dapibus tortor eget, aliquet est. Fusce vulputate, eros sit amet placerat mollis, mi magna scelerisque dui, ac dictum mauris ex nec magna. Praesent mattis erat ac arcu vulputate, non tristique ex ultricies. Fusce id orci pellentesque, elementum erat at, consequat est. Sed feugiat sollicitudin ornare. Praesent ac venenatis lectus. Vivamus eu suscipit justo, ac cursus metus. Sed aliquet ipsum dignissim imperdiet maximus. Mauris nulla ligula, tincidunt sed lectus id, sodales porta est. Curabitur egestas felis ut nisl hendrerit, at lacinia quam commodo. Vestibulum eu imperdiet orci, sed lacinia enim.'

export const Idata = ({ data }: { data: string }) => {
  return (
    <div className={styles.modalContent}>
      <div className={styles.bigText}>{data}</div>
    </div>
  )
}

export const Mdata = () => {
  const [edit, setEdit] = useState(false)
  const [mdata, setMdata] = useState('')

  const { sendAction } = useContext(WSContext) as any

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
              sendAction({
                account: 'gf.nft',
                action: 'setnftmdata',
                actionData: {
                  id: NFT?.tid,
                  mutables: mdata
                }
              })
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

export const SellNft = () => {
  const [token, setToken] = useState(tokens[0])
  const [price, setPrice] = useState('')

  const { sendAction } = useContext(WSContext) as any

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)

  const handleChange = (event: SelectChangeEvent) => {
    const newToken = tokens.find((token) => token.symbol === event.target.value)

    if (newToken) {
      setToken(newToken)
    }
  };

  return (
    <div className={styles.modalContent}>
      <div className={styles.form}>
        <Select value={token.symbol} onChange={handleChange}>
          {tokens.map((token) =>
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
          sendAction({
              account: 'gf.nft',
              action: 'sellnft',
              actionData: {
                id: NFT?.tid,
                price: `${Number.parseFloat(price).toFixed(4)} ${token.symbol}`,
                token: token.contract
              }
            }
          )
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

  const { sendAction } = useContext(WSContext) as any

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)

  console.log(date?.unix())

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
          sendAction({
            account: 'gf.nft',
            action: 'stakenft',
            actionData: {
              id: NFT?.tid,
              stake: 1,
              freezetime: date?.unix()
            }
          })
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

  const { sendAction } = useContext(WSContext) as any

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
          sendAction({
            account: 'gf.nft',
            action: 'setnftowner',
            actionData: {
              id: NFT?.tid,
              owner
            }
          })
          dispatch(hideModal())
        }}
      >
        Save
      </Button>
    </div>
  )
}
