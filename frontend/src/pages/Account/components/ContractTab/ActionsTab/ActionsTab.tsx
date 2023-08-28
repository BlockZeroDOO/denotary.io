import React, { useState } from "react";

import { clsx } from "../../../../../library";
import { IContract } from "../../../../../api/getContract";
import { Button, Input } from "../../../../../components";

import styles from "./ActionsTab.module.sass";

interface IActionsTab {
  contract: IContract | undefined
}

export const ActionsTab = ({ contract }: IActionsTab) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [inputValue, setInputValue] = useState('')

  const makeForm = () => {
    const actionType = contract?.actions[activeIndex].type
    const struct = contract?.structs.find((struct) => struct.name === actionType)

    if (!struct) {
      return []
    }

    return struct.fields
  }

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <p className={styles.title}>Select Actions</p>

        <div className={styles.tags}>

          {contract?.actions
            ?
            contract.actions.map((action, index) =>
              <div
                className={clsx(styles.tag, [styles.activeTag, index === activeIndex])}
                key={index}
                onClick={() => setActiveIndex(index)}
              >
                {action.name}
              </div>
            )
            : <span>no data</span>
          }

        </div>
      </div>

      {contract?.actions
        &&
          <div className={styles.item}>
              <p className={styles.title}>Enter Data</p>

              <form
                  className={styles.form}
                  onSubmit={(event) => event.preventDefault()}
              >
                {makeForm().map((field, index) =>
                  <div className={styles.inputBox} key={index}>
                    <p className={styles.inputTitle}>{field.name}</p>

                    <div className={styles.input}>
                      <Input
                        placeholder={field.type}
                        value={inputValue}
                        onChange={() => setInputValue('')}
                      />
                      <div className={styles.typeBox}>{field.type}</div>
                    </div>
                  </div>
                )}

                  <Button
                      type="submit"
                      className={styles.button}
                  >
                      Submit Transaction
                  </Button>
              </form>
          </div>
      }
    </div>
  )
}
