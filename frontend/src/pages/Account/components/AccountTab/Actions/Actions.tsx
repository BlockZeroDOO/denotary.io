import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Block, Button, Card, makeTable, RenderActionData, Tag } from "components";
import { getActions, IActionDetailed } from "api";
import { formatDate } from "library";

import { actionColor } from "./utils/actionColor";

import styles from "./Actions.module.sass";

const ActionsTable = makeTable<IActionDetailed>([
  {
    head: 'TrxId',
    className: styles.link,
    value: action => {
      const navigate = useNavigate()

      return (
        <a
          href={`/transaction/${action.trx_id}`}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/transaction/${action.trx_id}`)
            window.scrollTo(0, 0)
          }}
          className={styles.link}
        >
          {action.trx_id.slice(0, 10)}
        </a>
      )
    }
  },
  {
    head: 'Date',
    className: styles.date,
    value: action => formatDate(action.timestamp, 'yyyy-MM-dd H:mm')
  },
  {
    head: 'Action',
    value: action => {
      const color = actionColor(action.act?.name)

      return <Tag color={color} value={action.act?.name}/>
    }
  },
  {
    head: 'Data',
    value: action => RenderActionData(action)
  },
]);

export const Actions = () => {
  const [actions, setActions] = useState<IActionDetailed[]>([])
  const [skip, setSkip] = useState(0)

  const { id } = useParams()

  useEffect(() => {
    if (id) {
      getActions(id, 8, skip, '')
        .then((response) => {
          setActions([...actions, ...response.actions])
        })
    }
  }, [skip])


  return (
    <Block title='actions'>
      <Card className={styles.table}>
        {actions && <ActionsTable items={actions}/>}
      </Card>
      <div className={styles.buttonWrap}>
        <Button onClick={() => setSkip(skip + 8)}>load more data</Button>
      </div>
    </Block>
  )
}
