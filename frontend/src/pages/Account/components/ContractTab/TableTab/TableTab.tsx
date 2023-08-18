import React, { useState } from "react";
import { useParams } from "react-router-dom";

import { clsx } from "../../../../../library";
import { Button, Input, makeTable } from "../../../../../components";
import { useAsync } from "../../../../../hooks/useAsync";
import { getTable } from "../../../../../api";

import styles from "./TableTab.module.sass";
import { IRows, ITable } from "../../../../../api/getTable";
import { ITables } from "../../../../../api/getContract";

const Table = makeTable([
  {
    head: 'owner',
    value: row => row.owner
  },
  {
    head: 'hash',
    value: row => row.hash
  },
])

interface ITableTab {
  tables: ITables[] | undefined
}

export const TableTab = ({ tables }: ITableTab) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const { id } = useParams()

  const [table] = useAsync(
    async () => id ? getTable(id, 'abihash', id, '100') : null, [id]
  );

  console.log(table)

  const makeTableTable = () => {
    if (table) {
      let ar: any = []
      table.rows.map((row, index) => {
        for (const [key, value] of Object.entries(row)) {
          ar.push({
            head: key,
            value: value
          })
        }
      })
      console.log(ar)
    }
  }

  makeTableTable()

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <p className={styles.title}>Select Table</p>

        <div className={styles.tags}>

          {tables
            ?
            tables.map((table, index) =>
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
        >
          <div className={styles.input}>
            <p className={styles.inputTitle}>Scope</p>
            <Input
              placeholder='Search'
              value={id ? id : ''}
              onChange={() => console.log('input scope')}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Lower Bound</p>
            <Input
              placeholder='Search'
              value={''}
              onChange={() => console.log('input lower bound')}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Upper Bound</p>
            <Input
              placeholder='Search'
              value={''}
              onChange={() => console.log('input upper bound')}
            />
          </div>

          <div className={styles.input}>
            <p className={styles.inputTitle}>Limit</p>
            <Input
              placeholder='Search'
              value='100'
              onChange={() => console.log('input limit')}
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

        {table && <Table items={table.rows}/>}
      </div>
    </div>
  )
}
