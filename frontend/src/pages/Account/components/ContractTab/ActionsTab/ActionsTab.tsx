import React, { useContext, useState } from "react";

import { formatFormData, formatStupidData } from "./utils/formatType";
import { RecursiveFormComponent } from "./utils/RenderForm";

import { clsx } from "../../../../../library";
import { IContract } from "../../../../../api/getContract";
import { Button } from "../../../../../components";
import { WSContext } from "../../../../../App";

import styles from "./ActionsTab.module.sass";

interface IActionsTab {
  contract: IContract,
  account: string
}

export const ActionsTab = ({ contract, account }: IActionsTab) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const { sendCommand, session } = useContext(WSContext) as any

  const sendFormData = (e: any) => {
    const formData = new FormData(e.currentTarget)
    if (session) {
      const data = {
        req: true, session, action: 'transaction', data: {
          account: account,
          name: contract.actions[activeIndex].name,
          data: formatFormData(formData)
        }
      };
      sendCommand(data)
    }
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
                  onSubmit={(event) => {
                    event.preventDefault()
                    sendFormData(event)
                  }}
              >
                  <RecursiveFormComponent
                      data={formatStupidData(contract.actions[activeIndex].name, contract.structs)}
                      path=''
                  />

                  <Button
                      type="submit"
                      className={styles.buttonSubmit}
                  >
                      Submit Transaction
                  </Button>
              </form>
          </div>
      }
    </div>
  )
}
