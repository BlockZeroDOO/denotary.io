import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PaginationProps, Table } from "antd";

import { clsx } from "../../../../../library";
import { Button, Input } from "../../../../../components";
import { getTable, IContract, ITable } from "../../../../../api";

import styles from "./TableTab.module.sass";

interface ITableTab {
  contract: IContract
  name: string
}

export const TableTab = ({ contract, name }: ITableTab) => {
  const { id } = useParams()

  const [table, setTable] = useState<ITable>()
  const [rows, setRows] = useState<any[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [currentPage, setCurrentPage] = useState(1);

  const [scope, setScope] = useState(id ? id : '')
  const [lowerBound, setLowerBound] = useState('')
  const [userLowerBound, setUserLowerBound] = useState('')
  const [upperBound, setUpperBound] = useState('')
  const [limit, setLimit] = useState('10')

  const getTableRows = async (lowerBound: string) => {
    if (id && contract.tables) {
      await getTable(
        name,
        contract ? contract?.tables[activeIndex].name : '',
        scope,
        limit === '' ? '10' : limit,
        upperBound,
        lowerBound
      )
        .then((response) => {
          setTable(response)
          if(response.rows) {
            setRows(response.rows)
          }
        })
    }
  }

  useEffect(() => {
    getTableRows(lowerBound)
  }, [activeIndex, contract])

  useEffect(() => {
    if (id && contract.tables) {
      getTable(
        name,
        contract ? contract?.tables[activeIndex].name : '',
        scope,
        limit === '' ? '10' : limit,
        upperBound,
        lowerBound
      )
        .then((response) => {
          setTable(response)
          if(response.rows) {
            setRows([...rows, ...response.rows])
          }
        })
    }
  }, [lowerBound])

  const makeColumns = () => {
    const tableType = contract.tables[activeIndex].type
    const struct = contract.structs.find((struct) => struct.name === tableType)
    const columns: any[] = []

    if (!struct) {
      return columns
    }

    columns.push({
      title: '#',
      dataIndex: 'index',
      key: 'index'
    })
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
    if (rows.length > 0) {
      return rows.map((row, index) => {
        for (const [key, value] of Object.entries(row)) {
          try {
            if (typeof value === 'object') {
              row[key] = JSON.stringify(value);
            }
          } catch (e) {
          }
        }

        return ({
          ...row,
          key: index,
          index: index + 1
        })
      })
    }
  }

  const changePage: PaginationProps['onChange'] = (page) => {
    setCurrentPage(page)
  };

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
                onClick={() => {
                  setActiveIndex(index)
                  setRows([])
                  setScope(id ? id : '')
                  setUserLowerBound('')
                  setLowerBound('')
                  setUpperBound('')
                  setLimit('10')
                }}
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
              getTableRows(userLowerBound)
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
              type="number"
              placeholder='Search'
              value={userLowerBound}
              onChange={(e) => setUserLowerBound(e.target.value)}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Upper Bound</p>
            <Input
              type="number"
              placeholder='Search'
              value={upperBound}
              onChange={(e) => setUpperBound(e.target.value)}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Limit</p>
            <Input
              type="number"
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
                <Table
                    dataSource={makeRows()}
                    columns={makeColumns()}
                    pagination={{
                      current: currentPage,
                      onChange: changePage,
                      showSizeChanger: true,
                    }}

                />
            </div>
        }
        {contract.structs && table?.more &&
            <div className={styles.buttonLoad}>
                <Button onClick={() => setLowerBound(table.next_key)}>load more data</Button>
            </div>
        }
      </div>
    </div>
  )
}
