import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { Button, Card, Input, Popup } from "../../../../components";
import { ReactComponent as SearchIcon } from "../../../../assets/icons/searchIcon.svg";
import { getContract, IContract } from "../../../../api";
import { clsx } from "../../../../library";
import { RootState } from "../../../../store/store";

import { TableTab } from "./TableTab";
import { ActionsTab } from "./ActionsTab";
import { ABITab } from "./ABITab";

import styles from "./ContractTab.module.sass";

export const ContractTab = () => {
  const account = useSelector((state: RootState) => state.account.account)

  const [inputValue, setInputValue] = useState(account?.account.account_name ?? '')
  const [tab, setTab] = useState<'table' | 'actions' | 'ABI'>('table')
  const [contractData, setContractData] = useState<IContract>()

  const getContractData = async (name: string) => {
    await getContract(name)
      .then((response) => {
        setContractData(response)
      })
  }

  useEffect(() => {
    if (account) {
      getContractData(account.account.account_name)
    }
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

      {contractData && tab === 'table' && <TableTab contract={contractData} name={inputValue}/>}
      {contractData && tab === 'actions' && <ActionsTab contract={contractData} account={inputValue}/>}
      {contractData && tab === 'ABI' && <ABITab contract={contractData}/>}

      {contractData && !contractData.tables && <Popup>Contract {inputValue} cannot be retrieved</Popup>}
    </Card>
  )
}
