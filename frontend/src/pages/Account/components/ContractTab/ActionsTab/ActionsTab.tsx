import React, { useState } from "react";

import { clsx } from "../../../../../library";
import { IContract } from "../../../../../api/getContract";
import { Button, Input } from "../../../../../components";

import styles from "./ActionsTab.module.sass";

interface IActionsTab {
  contract: IContract
}

const actionData =
  {
    name: 'configs',
    ricContract: '111',
    type: 'configs'
  }

const structData = [
  {
    name: 'configs',
    base: '',
    fields: [
      {
        name: 'newname',
        type: 'accountname'
      },
      {
        name: 'bid',
        type: 'bid[]'
      },
      {
        name: 'bi',
        type: 'bi[]'
      },
    ]
  },
  {
    name: 'bid',
    base: '',
    fields: [
      {
        name: 'bidField1',
        type: 'string'
      },
      {
        name: 'bidField2',
        type: 'string'
      },
    ]
  },
  {
    name: 'bi',
    base: '',
    fields: [
      {
        name: 'biId',
        type: 'id[]'
      },
    ]
  },
  {
    name: 'id',
    base: '',
    fields: [
      {
        name: 'idField1',
        type: 'string'
      },
      {
        name: 'idField2',
        type: 'string'
      },
      {
        name: 'idField3',
        type: 'string'
      },
    ]
  },
]

export const ActionsTab = ({ contract }: IActionsTab) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [inputValue, setInputValue] = useState('')

  const makeForm = (type: string) => {
    // const actionType = contract.actions[activeIndex].type
    // const struct = contract.structs.find((struct) => struct.name === actionType)

    const actionType = type
    const struct = structData.find((struct) => struct.name === actionType)

    if (!struct) {
      return []
    }

    return (
      <form
        className={styles.form}
        onSubmit={(event) => event.preventDefault()}
      >
        {struct.fields.map((field, index) => {
            // const subItem = contract.structs.find((struct) => {
            const subItem = structData.find((struct) => {
              return field.type.slice(0, -2) === struct.name
            })

            if (subItem) {
              return (
                makeSubForm(field)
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
    )
  }

  const makeSubForm = (fieldIncome: { name: string, type: string }) => {
    const subActionType = fieldIncome.type.slice(0, -2)
    // const struct = contract.structs.find((struct) => struct.name === subActionType)
    const struct = structData.find((struct) => struct.name === subActionType)

    if (!struct) {
      return []
    }

    const hasNestedFields = struct.fields.find((field) => {
      return structData.find((struct) => field.type.slice(0, -2) === struct.name)
    })

    console.log('nestedField ', hasNestedFields)

    return (
      <div className={styles.subForm}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          {fieldIncome.name}
          <span style={{ opacity: '.4' }}>{fieldIncome.type}</span>
        </div>

        {hasNestedFields
          ?
          <div>{makeSubForm(hasNestedFields)}</div>
          :
          <div>{makeArrEl(struct)}</div>
        }

      </div>
    )
  }

  const makeArrEl = (struct: any) => {
    return (
      <div
        style={{
          display: 'flex',
          gap: '4px'
        }}
      >
        <div className={styles.subFormInputBox}>

          {struct.fields.map((field: any) =>
            <div className={styles.inputBox}>
              <p className={styles.inputTitle}>{field.name}</p>
              <div className={styles.input}>
                <Input
                  placeholder={field.name}
                  value={inputValue}
                  onChange={() => setInputValue('')}
                  style={{ background: 'var(--lightThemeColor)' }}
                />
                <div className={styles.typeBox}>asset</div>
              </div>
            </div>
          )}

        </div>
        <span className={styles.closeButton}/>
      </div>
    )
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

            {makeForm(actionData.type)}

          </div>
      }
    </div>
  )
}
