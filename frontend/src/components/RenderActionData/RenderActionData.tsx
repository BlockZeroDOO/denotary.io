import React from "react";
import { useNavigate } from "react-router-dom";

import { IActionDetailed } from "../../api/getActions";
import { Tag, TagColor } from "../Tag";

import styles from "./RenderActionData.module.sass";

export const RenderActionData = (action: IActionDetailed) => {
  const navigate = useNavigate()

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
            onClick={() => navigate(`/account/${actionData.from}`)}
            className={styles.name}
          >
            {actionData.from}
          </a>
          →
          <a
            onClick={() => navigate(`/account/${actionData.to}`)}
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
              onClick={() => navigate(`/account/${actionData.from}`)}
              className={styles.name}
            >
              {actionData.from}
            </a>
            →
            <a
              onClick={() => navigate(`/account/${actionData.receiver}`)}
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
      <>-</>
    )
  }
}
