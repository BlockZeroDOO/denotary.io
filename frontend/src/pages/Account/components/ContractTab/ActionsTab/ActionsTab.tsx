import React, { useState } from "react";

import { clsx } from "../../../../../library";
import { IContract } from "../../../../../api/getContract";
import { Button, Input } from "../../../../../components";

import styles from "./ActionsTab.module.sass";

interface IActionsTab {
  contract: IContract
}

export const ActionsTab = ({ contract }: IActionsTab) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [inputValue, setInputValue] = useState('')

  const makeForm = () => {
    const actionType = contract.actions[activeIndex].type
    const struct = contract.structs.find((struct) => struct.name === actionType)

    if (!struct) {
      return []
    }

    return struct.fields
  }

  const makeSubForm = (type: string) => {
    const subActionType = type.slice(0, -2)
    const struct = contract.structs.find((struct) => struct.name === subActionType)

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

          {contract.actions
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

      {contract.actions
        &&
          <div className={styles.item}>
              <p className={styles.title}>Enter Data</p>

              <form
                  className={styles.form}
                  onSubmit={(event) => event.preventDefault()}
              >
                {makeForm().map((field, index) => {
                    if (field.type.slice(-2) === '[]') {
                      return (
                        <div className={styles.subForm} key={index}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between'
                            }}
                          >
                            {field.name}
                            <span style={{ opacity: '.4' }}>{field.type.slice(0, -2)}</span>
                          </div>

                          <div className={styles.subFormInputBox}>
                            {makeSubForm(field.type).map((subField, index) =>

                              <div className={styles.inputBox} key={index}>
                                <p className={styles.inputTitle}>{subField.name}</p>
                                <div className={styles.input}>
                                  <Input
                                    placeholder={subField.name}
                                    value={inputValue}
                                    onChange={() => setInputValue('')}
                                    style={{ background: 'var(--lightThemeColor)' }}
                                  />
                                  <div className={styles.typeBox}>asset</div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )

                    } else {
                      return (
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
                      )
                    }
                  }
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
