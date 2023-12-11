import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Option, Select } from "@mui/base";

import { Button, Input } from "../../components";
import { RootState } from "../../store/store";
import { clsx } from "../../library";

import styles from "./NFT.module.sass";

interface IEditCollection {
  onSubmit: () => void
  makeAction: (action: string, actionData: any) => void
}

export const EditCollection = ({ onSubmit, makeAction }: IEditCollection) => {
  const [newCollection, setNewCollection] = useState('')

  const NFT = useSelector((state: RootState) => state.NFT.nft)

  return (
    <div className={styles.modalContent}>
      <Input
        value={newCollection}
        placeholder='Collection name...'
        onChange={(e) => setNewCollection(e.target.value)}
        className={styles.input}
      />
      <Button
        onClick={() => {
          makeAction('cnedit', {
            id: NFT?.cid,
            cname: newCollection,
            desc: NFT?.cdesc
          })
          onSubmit()
        }}
      >
        Save
      </Button>
    </div>
  )
}

const bigText = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pretium eu erat vitae eleifend. Mauris sed erat nisi. In rhoncus eleifend magna, in gravida tellus ullamcorper et. Nullam venenatis quis orci quis vulputate. Vestibulum ac magna at sem varius condimentum sed at mi. Donec posuere mauris nec egestas lobortis. In hac habitasse platea dictumst.Nullam euismod elit cursus, aliquet nisi ut, luctus lectus. Maecenas ac lobortis tellus. Vivamus auctor lorem ut dolor mattis, in consequat massa ultricies. Ut sagittis ac neque in blandit. Quisque tincidunt, erat a ornare tincidunt, enim ex fringilla mi, vehicula congue sem metus id ligula. Interdum et malesuada fames ac ante ipsum primis in faucibus. Quisque placerat fringilla neque, eget efficitur leo ullamcorper eu.Mauris sed aliquam felis. Aenean elit dui, porttitor non semper at, auctor eget augue. Pellentesque finibus blandit lobortis. In id diam ut orci interdum venenatis vestibulum a tortor. Suspendisse sit amet turpis tempor, dapibus tortor eget, aliquet est. Fusce vulputate, eros sit amet placerat mollis, mi magna scelerisque dui, ac dictum mauris ex nec magna. Praesent mattis erat ac arcu vulputate, non tristique ex ultricies. Fusce id orci pellentesque, elementum erat at, consequat est. Sed feugiat sollicitudin ornare. Praesent ac venenatis lectus. Vivamus eu suscipit justo, ac cursus metus. Sed aliquet ipsum dignissim imperdiet maximus. Mauris nulla ligula, tincidunt sed lectus id, sodales porta est. Curabitur egestas felis ut nisl hendrerit, at lacinia quam commodo. Vestibulum eu imperdiet orci, sed lacinia enim.'

interface IIdata {
  data: string,
}

export const Idata = ({ data }: IIdata) => {
  return (
    <div className={styles.modalContent}>
      <div className={styles.bigText}>{data}</div>
    </div>
  )
}

interface IMdata {
  data: string,
  onSubmit: () => void
  makeAction: (action: string, actionData: any) => void
}

export const Mdata = ({ data, onSubmit, makeAction }: IMdata) => {
  const [edit, setEdit] = useState(false)
  const [mdata, setMdata] = useState('')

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
              makeAction('setnftmdata', {
                id: NFT?.tid,
                mutables: mdata
              })
              onSubmit()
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
        <div className={styles.bigText}>{data}</div>
        <Button onClick={() => setEdit(true)}>Edit</Button>
      </div>
    )
  }
}

export const SellNft = ({ onSubmit, makeAction }: IEditCollection) => {
  const [price, setPrice] = useState('')

  const NFT = useSelector((state: RootState) => state.NFT.nft)

  return (
    <div className={styles.modalContent}>
      <Select>
        <Option value={'GFT'}>eosio.token</Option>
        <Option value={'CDT'}>gf.cdt</Option>
        <Option value={'FAA'}>testdextknaa</Option>
        <Option value={'FBB'}>testdextknbb</Option>
        <Option value={'FLA'}>testswapsfla</Option>
      </Select>

      <Input
        value={price}
        placeholder='Price...'
        onChange={(e) => setPrice(e.target.value)}
        className={styles.input}
      />
      <Button>Save</Button>
    </div>
  )
}
