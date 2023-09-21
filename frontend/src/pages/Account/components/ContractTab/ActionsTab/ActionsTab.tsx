import React, { useState } from "react";

import { formatStupidData } from "./utils/formatType";
import { RecursiveFormComponent } from "./utils/RenderForm";

import { clsx } from "../../../../../library";
import { IContract } from "../../../../../api/getContract";
import { Button } from "../../../../../components";

import styles from "./ActionsTab.module.sass";

interface IActionsTab {
  contract: IContract
}

export const ActionsTab = ({ contract }: IActionsTab) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <p className={styles.title}>Select Actions</p>

        <div className={styles.tags}>

          {contract.actions
            ?
            contract.actions.map((action, index) =>
              <div
                className={clsx(styles.tag, [styles.activeTag, index === activeIndex])}
                key={index}
                onClick={(e) => {
                  setActiveIndex(index)

                }}
              >
                {action.name}
              </div>
            )
            : <span>no data</span>
          }

        </div>
      </div>

      {contract.actions
        &&
          <div className={styles.item}>
              <p className={styles.title}>Enter Data</p>
              <div className={styles.form}>
                  <RecursiveFormComponent
                      data={formatStupidData(contract.actions[activeIndex].name, contract.structs)}/>

                  <Button
                      type="submit"
                      className={styles.buttonSubmit}
                  >
                      Submit Transaction
                  </Button>
              </div>
          </div>
      }
    </div>
  )
}
