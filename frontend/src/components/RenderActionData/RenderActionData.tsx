import React from "react";

import { IActionDetailed } from "../../api/getActions";
import { Tag, TagColor } from "../Tag";

import styles from "./RenderActionData.module.sass";
import { clsx } from "../../library";

export const RenderActionData = (action: IActionDetailed) => {

  const actionType = action.action_trace.act.name
  const actionData = action.action_trace.act.data

  if (actionType === 'transfer') {
    return (
      <div
        style={{
          display: 'flex',
          gap: '30px',
          flexWrap: 'wrap'
        }}
      >
        <span>
          <a
            href={`/account/${actionData.from}/`}
            className={styles.name}
          >
            {actionData.from}
          </a>
          →
          <a
            href={`/account/${actionData.to}/`}
            className={styles.name}>{actionData.to}
          </a>
        </span>

        <span className={styles.quantity}>{actionData.quantity}</span>
        <span>{actionData.memo}</span>
      </div>
    )
  } else if (actionType === 'update') {
    return (
      <div
        style={{
          display: 'flex',
          gap: '6px'
        }}
      >
        account: -
        <span className={styles.questionMark}>?</span>
      </div>
    )
  } else if (actionType === 'delegatebw') {
    return (
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexDirection: 'column'
        }}
      >
        <div className={styles.row}>
          <div>amount: {actionData.amount}</div>
          <div>CPU: <Tag color={TagColor.Lightgreen} value={actionData.stake_cpu_quantity} borderRadius='4px'/></div>
          <div>NET: <Tag color={TagColor.Lightgreen} value={actionData.stake_net_quantity} borderRadius='4px'/></div>
        </div>
        <div className={styles.row}>
          <span>
            <a
              href={`/account/${actionData.from}/`}
              className={styles.name}
            >
              {actionData.from}
            </a>
            →
            <a
              href={`/account/${actionData.receiver}/`}
              className={styles.name}
            >
              {actionData.receiver}
            </a>
          </span>

          <div>transfer: <Tag color={TagColor.White} value={actionData.transfer ? 'true' : 'false'} borderRadius='4px'/>
          </div>
        </div>
      </div>
    )
  } else if (actionType === 'fee') {
    return (
      <div
        style={{
          display: 'flex',
          gap: '20px'
        }}
      >
        <div>contract: -</div>
        <div>quantity: <Tag color={TagColor.Gold} value={actionData.quantity} borderRadius='4px'/></div>
      </div>
    )
  } else {
    return (
      <div className={styles.defaultRender}>{renderItem(actionData)}</div>
    )
  }
}

const renderItem = (actionData: any) => {
  let draw = []

  for (let obj in actionData) {
    if (obj === '$$typeof') {
      return actionData;
    }

    if (typeof actionData[obj] != 'object') {
      draw.push(
        <div key={'s_' + draw.length} className={styles.item}>
          <b>{obj}: </b>
          <p className={styles.text}>{actionData[obj]}</p>
        </div>
      );
    } else {
      try {
        draw.push(
          <React.Fragment key={'s_' + draw.length}>
            <span>
              {obj} {Array.isArray(actionData[obj]) && <span>[ ]</span>}:
            </span>
          </React.Fragment>
        );

        draw.push(renderSubItem(actionData[obj]))
      } catch (e) {
      }
    }
  }
  return draw
}

const renderSubItem = (data: any, nested?: boolean): any => {

  if (Array.isArray(data)) {

    return data.map((el, dataIndex) => {

      if (typeof el === 'object') {

        return (
          <div
            key={dataIndex}
            className={clsx(styles.subitem, styles.subitemObject)}
          >

            {Object.entries(el).map((el, elIndex) =>
              <div key={elIndex} style={{ marginLeft: nested ? '15px' : '0' }}>
                <>
                  <b>{el[0]}: </b>
                  {el[1]}
                </>
              </div>
            )}

          </div>
        )
      } else {

        return (
          <div
            key={dataIndex}
            className={styles.subitem}
          >
            <b>{el}</b>
          </div>
        )
      }
    })
  } else if (typeof data === 'object') {

    let nestedObjects = []

    for (let [key, value] of Object.entries(data)) {

      if (typeof value === 'object') {

        nestedObjects.push(
          <div key={key}>
            <b className={styles.subitem}>
              {key} {Array.isArray(value) && <span>[ ]</span>}:
            </b>
          </div>
        )

        nestedObjects.push(renderSubItem(value, true))
      } else {

        if (typeof data === 'boolean') {
          value = value ? 'true' : 'false'
        }

        nestedObjects.push(
          <div
            key={key}
            className={styles.subitem}
          >
            <>
              <b>{key}: </b>
              {value}
            </>
          </div>
        )
      }
    }

    return nestedObjects
  } else {

    if (typeof data === 'boolean') {
      data = data ? 'true' : 'false'
    }

    return (
      <div key={Math.random()}>
        {data}
      </div>
    )
  }
}
