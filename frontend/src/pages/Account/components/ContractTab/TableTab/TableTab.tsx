import React, { useState } from "react";
import { useParams } from "react-router-dom";

import { ITable } from "../../../../../api/getContract";
import { clsx } from "../../../../../library";
import { Button, CheckBox, Input } from "../../../../../components";

import styles from "./TableTab.module.sass";

interface ITableTab {
  tables: ITable[] | undefined
}

export const TableTab = ({ tables }: ITableTab) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [checked, setChecked] = useState(false)

  const { id } = useParams()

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
              value={'100'}
              onChange={() => console.log('input limit')}
            />
          </div>

          <div className={styles.actions}>
            <CheckBox checked={checked} label='Reverse' onChange={() => setChecked(!checked)}/>

            <Button className={styles.button}>refresh</Button>
          </div>

        </form>
      </div>


    </div>
  )
}
