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
  contract: IContract
  name: string
}

export const ContractTab = ({ name, contract }: IContractTab) => {
  const [inputValue, setInputValue] = useState(name)
  const [tab, setTab] = useState<'table' | 'actions' | 'ABI'>('table')
  const [contractData, setContractData] = useState<IContract>(contract)

  const getContractData = async (name: string) => {
    await getContract(name)
      .then((response) => {
        setContractData(response)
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

      {tab === 'table' && <TableTab contract={contractData} name={inputValue}/>}
      {tab === 'actions' && <ActionsTab contract={contractData} account={inputValue}/>}
      {tab === 'ABI' && <ABITab contract={contractData}/>}

      {!contractData.tables && <Popup>Contract {inputValue} cannot be retrieved</Popup>}
    </Card>
  )
}
