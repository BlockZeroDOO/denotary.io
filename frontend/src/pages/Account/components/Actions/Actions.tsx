import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { actionColor } from "./utils/actionColor";

import { Block, Button, Card, makeTable, RenderActionData, Tag } from "../../../../components";
import { getActions } from "../../../../api";
import { formatDate } from "../../../../library";
import { IActionDetailed } from "../../../../api/getActions";

import styles from "./Actions.module.sass";

const ActionsTable = makeTable<IActionDetailed>([
  {
    head: 'TrxId',
    className: styles.link,
    value: action => <a
      href={`/transaction/${action.action_trace.trx_id}`}
      className={styles.link}
    >
      {action.action_trace.trx_id.slice(0, 10)}
    </a>
  },
  {
    head: 'Date',
    className: styles.date,
    value: action => formatDate(action.block_time, 'yyyy-MM-dd H:mm')
  },
  {
    head: 'Action',
    value: action => {
      const color = actionColor(action.action_trace.act.name)

      return <Tag color={color} value={action.action_trace.act.name}/>
    }
  },
  {
    head: 'Data',
    value: action => <div className={styles.data}>{RenderActionData(action)}</div>
  },
]);

export const Actions = () => {
  const [actions, setActions] = useState<IActionDetailed[]>([])
  const [from, setFrom] = useState(0)

  const { id } = useParams()

  const offset = 7

  useEffect(() => {
    if (id) {
      getActions(id, from, offset)
        .then((response) => {
          setActions([...actions, ...response.actions])
        })
    }
  }, [from])

  return (
    <Block title='actions'>
      <Card className={styles.table}>
        {actions && <ActionsTable items={actions}/>}
      </Card>
      <div className={styles.buttonWrap}>
        <Button onClick={() => setFrom(from + 8)}>load more data</Button>
      </div>
    </Block>
  )
}
