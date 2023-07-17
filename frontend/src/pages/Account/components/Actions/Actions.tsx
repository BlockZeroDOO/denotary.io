import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ActionColor } from "./utils/renderActions";

import { Block, Button, Card, makeTable, Tag } from "../../../../components";
import { useAsync } from "../../../../hooks/useAsync";
import { getActions } from "../../../../api";
import { formatDate } from "../../../../library";
import { IActionDetailed } from "../../../../api/getActions";

import styles from "./Actions.module.sass";

const ActionsTable = makeTable<IActionDetailed>([
  {
    head: 'TrxId',
    className: styles.link,
    value: action => {
      const navigate = useNavigate();

      return (
        <span className={styles.split}>
          <a data-link onClick={() => navigate(`/dashboard`)}>
            {action.action_trace.trx_id.slice(0, 10)}
          </a>
        </span>
      );
    }
  },
  {
    head: 'Date',
    className: styles.date,
    value: action => formatDate(action.block_time, 'yyyy-MM-dd H:mm')
  },
  {
    head: 'Action',
    value: action => {
      const color = ActionColor(action.action_trace.act.name)

      return <Tag color={color} value={action.action_trace.act.name}/>
    }
  },
  {
    head: 'Data',
    value: action => action.action_trace.act.data.from
  },
]);

export const Actions = () => {
  const { id } = useParams()

  const [actions, isLoading, error] = useAsync(async () => (
    id ? getActions(id) : null
  ), [id]);

  return (
    <Block title='actions'>
      <Card className={styles.table}>
        {actions && <ActionsTable items={actions.actions}/>}
      </Card>
      <div className={styles.buttonWrap}>
        <Button>load more data</Button>
      </div>
    </Block>
  )
}
