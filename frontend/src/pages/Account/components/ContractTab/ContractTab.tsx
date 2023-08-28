import React, { useEffect, useState } from "react";

import { TableTab } from "./TableTab";
import { ActionsTab } from "./ActionsTab";
import { ABITab } from "./ABITab";

import { Button, Card, Input, Popup } from "../../../../components";
import { ReactComponent as SearchIcon } from "../../../../assets/icons/searchIcon.svg";
import { getContract, IContract } from "../../../../api/getContract";
import { clsx } from "../../../../library";

import styles from "./ContractTab.module.sass";

interface IContractTab {
  name: string
}

export const ContractTab = ({ name }: IContractTab) => {
  const [inputValue, setInputValue] = useState(name)
  const [tab, setTab] = useState<'table' | 'actions' | 'ABI'>('table')
  const [contract, setContract] = useState<IContract>()

  const getContractData = async (name: string) => {
    await getContract(name)
      .then((response) => {
        setContract(response)
      })
  }

  useEffect(() => {
    getContractData(name)
  }, [])

  const searchContract = async () => {
    if (inputValue === '') {
      return
    } else {
      getContractData(inputValue)
    }
  }

  return (
    <Card className={styles.container}>

      <form
        className={styles.form}
        onSubmit={(event) => {
          searchContract()
          event.preventDefault()
        }}
      >
        <span className={styles.formTitle}>Contract Name</span>

        <div className={styles.inputBox}>
          <SearchIcon className={styles.searchIcon}/>

          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          className={styles.button}
        >
          get contract
        </Button>
      </form>

      <div className={styles.tabsBox}>
        <div className={styles.tab}>
          <span
            className={clsx(styles.tabTitle, [styles.active, tab === 'table'])}
            onClick={() => setTab('table')}
          >
            Table
          </span>
        </div>

        <div className={styles.tab}>
          <span
            className={clsx(styles.tabTitle, [styles.active, tab === 'actions'])}
            onClick={() => setTab('actions')}
          >
            Actions
          </span>
        </div>

        <div className={styles.tab}>
          <span
            className={clsx(styles.tabTitle, [styles.active, tab === 'ABI'])}
            onClick={() => setTab('ABI')}
          >
            ABI
          </span>
        </div>
      </div>

      {tab === 'table' && <TableTab contract={contract} name={inputValue}/>}
      {tab === 'actions' && <ActionsTab contract={contract}/>}
      {tab === 'ABI' && <ABITab contract={contract}/>}

      {!contract?.tables && <Popup>Contract {inputValue} cannot be retrieved</Popup>}
    </Card>
  )
}
