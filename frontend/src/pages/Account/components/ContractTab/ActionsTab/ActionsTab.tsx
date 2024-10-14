import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { clsx } from "library";
import { IContract } from "api";
import { Button } from "components";
import { RootState } from "store";
import { getSocket } from "utils";
import { ReactComponent as WarningIcon } from 'icons/warningIcon.svg';
import { ReactComponent as CancelIcon } from 'icons/cancelIcon.svg';
import { ReactComponent as SuccessIcon } from 'icons/successIcon.svg';
import { ReactComponent as ErrorIcon } from 'icons/errorIcon.svg';

import { formatFormData, formatStupidData } from "./utils/formatType";
import { RecursiveFormComponent } from "./utils/RenderForm";

import styles from "./ActionsTab.module.sass";

interface IActionsTab {
  contract: IContract,
  account: string
}

export const ActionsTab = ({ contract, account }: IActionsTab) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [actionStatus, setActionStatus] = useState<'' | 'sent' | 'success' | 'canceled' | 'error'>('')

  const connected = useSelector((state: RootState) => state.realtime.connected)
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)

  const sendFormData = (e: any) => {
    const formData = new FormData(e.currentTarget)
    const socket = getSocket()

    const data = JSON.stringify({
      action: 'transaction',
      status: 'request',
      args: {
        account: account,
        name: contract.actions[activeIndex].name,
        data: formatFormData(formData)
      },
      result: {}
    })

    socket?.send(data)
  }

  useEffect(() => {
    if (transactionResponse && transactionResponse.args.name === contract.actions[activeIndex].name) {
      switch (transactionResponse.status) {
        case 'rejected':
          setActionStatus('canceled')
          break

        case 'errorChain':
          setActionStatus('error')
          break

        case 'success':
          setActionStatus('success')
          break

        default:
          setActionStatus('')
      }
    }
  }, [transactionResponse])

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
                onClick={() => {
                  setActiveIndex(index)
                  setActionStatus('')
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
              <form
                  className={styles.form}
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (connected) {
                      sendFormData(event)
                      setActionStatus('sent')
                    }
                  }}
              >
                  <RecursiveFormComponent
                      data={formatStupidData(contract.actions[activeIndex].name, contract.structs)}
                      path=''
                  />

                  <div className={styles.formAction}>
                      <Button
                          type="submit"
                          className={clsx(styles.buttonSubmit, [styles.disabled, !connected])}
                          disabled={!connected}
                      >
                          Submit Transaction
                      </Button>

                    {actionStatus === 'sent' &&
                        <div className={styles.actionResponse}>
                            <WarningIcon className={styles.iconResponse}/>

                            <p className={styles.textResponse}>Check your phone</p>
                        </div>
                    }

                    {actionStatus === 'canceled' &&
                        <div className={styles.actionResponse}>
                            <CancelIcon className={styles.iconResponse}/>

                            <p className={styles.textResponse}>Canceled</p>
                        </div>
                    }

                    {actionStatus === 'success' &&
                        <div className={styles.actionResponse}>
                            <SuccessIcon className={styles.iconResponse}/>

                            <p className={styles.textResponse}>Thanks</p>
                        </div>
                    }

                    {actionStatus === 'error' &&
                        <div className={styles.actionResponse}>
                            <ErrorIcon className={styles.iconResponse}/>

                            <p className={clsx(styles.textResponse, styles.error)}>Error: {transactionResponse.result.error}</p>
                        </div>
                    }

                    {!connected &&
                        <div className={styles.actionResponse}>
                            <ErrorIcon className={styles.iconResponse}/>

                            <p className={clsx(styles.textResponse, styles.error)}>No connection to the wallet</p>
                        </div>
                    }
                  </div>
              </form>
          </div>
      }
    </div>
  )
}
