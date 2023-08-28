import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Table } from "antd";

import { clsx } from "../../../../../library";
import { Button, Input } from "../../../../../components";
import { getTable } from "../../../../../api";
import { IContract } from "../../../../../api/getContract";
import { ITable } from "../../../../../api/getTable";

import styles from "./TableTab.module.sass";

interface ITableTab {
  contract: IContract
  name: string
}

export const TableTab = ({ contract, name }: ITableTab) => {
  const { id } = useParams()

  const [table, setTable] = useState<ITable>()
  const [activeIndex, setActiveIndex] = useState(0)

  const [scope, setScope] = useState(id ? id : '')
  const [lowerBound, setLowerBound] = useState('')
  const [upperBound, setUpperBound] = useState('')
  const [limit, setLimit] = useState('100')

  const getTableRows = async () => {
    if (id && contract.tables) {
      await getTable(
        name,
        contract ? contract?.tables[activeIndex].name : '',
        scope,
        limit === '' ? '100' : limit,
        upperBound,
        lowerBound
      )
        .then((response) => {
		  if(response?.rows?.length > 0){
			response.rows = response.rows.map((row, index) => {
			  for (const [key, value] of Object.entries(row)) {
				try{
				  if(typeof value === 'array' || typeof value === 'object'){
					console.log(key, value);
					row[key] = JSON.stringify(value);
				  }
				}catch(e){}
			  }
			  return row;
			});
		  }
          setTable(response)
        })
    }
  }

  useEffect(() => {
    getTableRows()
  }, [activeIndex, contract])

  const makeColumns = () => {
    const tableType = contract.tables[activeIndex].type
    const struct = contract.structs.find((struct) => struct.name === tableType)
    const columns: any[] = []

    if (!struct) {
      return columns
    }

    struct.fields.forEach((field) =>
      columns.push({
        title: field.name,
        dataIndex: field.name,
        key: field.name
      })
    )
    return columns
  }

  const makeRows = () => {
    if (table?.rows) {
      return table?.rows.map((row, index) => ({
        ...row,
        key: index
      }))
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <p className={styles.title}>Select Table</p>

        <div className={styles.tags}>

          {contract.tables
            ?
            contract.tables.map((table, index) =>
              <div
                className={clsx(styles.tag, [styles.activeTag, index === activeIndex])}
                key={index}
                onClick={() => setActiveIndex(index)}
              >
                {table.name}
              </div>
            )
            : <span>no data</span>
          }

        </div>
      </div>


      <div className={styles.item}>
        <p className={styles.title}>Enter Parameters</p>
        <form
          className={styles.form}
          onSubmit={(event) => {
            if (scope !== '') {
              getTableRows()
            }
            event.preventDefault()
          }}
        >
          <div className={styles.input}>
            <p className={styles.inputTitle}>Scope</p>
            <Input
              placeholder='Search'
              value={scope ? scope : ''}
              onChange={(e) => setScope(e.target.value)}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Lower Bound</p>
            <Input
              placeholder='Search'
              value={lowerBound}
              onChange={(e) => setLowerBound(e.target.value)}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Upper Bound</p>
            <Input
              placeholder='Search'
              value={upperBound}
              onChange={(e) => setUpperBound(e.target.value)}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Limit</p>
            <Input
              placeholder='Search'
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
            />
          </div>


          <Button
            type="submit"
            className={styles.button}
          >
            refresh
          </Button>

        </form>
      </div>

      <div className={styles.item}>
        <p className={styles.title}>Table Result</p>
        {contract.tables
          &&
            <div style={{ overflowX: 'auto' }}>
                <Table dataSource={makeRows()} columns={makeColumns()}/>
            </div>
        }
      </div>
    </div>
  )
}
