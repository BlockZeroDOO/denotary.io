import React, { useState } from "react";

import { TableTab } from "./TableTab";

import { Button, Card, Input } from "../../../../components";
import { ReactComponent as SearchIcon } from "../../../../assets/icons/searchIcon.svg";
import { getContract, IContract } from "../../../../api/getContract";
import { clsx } from "../../../../library";

import styles from "./ContractTab.module.sass";

interface IContractTab {
  name: string
  contract: IContract | undefined
}

export const ContractTab = ({ name, contract }: IContractTab) => {
  const [inputValue, setInputValue] = useState(name)
  const [tab, setTab] = useState('table')
  const [contractData, setContractData] = useState(contract)

  const searchContract = async () => {
    if (inputValue === '') {
      console.log('contract not found')
    } else {
      const result = await getContract(inputValue)
      setContractData(result)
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

      {tab === 'table' && <TableTab contract={contractData}/>}
    </Card>
  )
}
