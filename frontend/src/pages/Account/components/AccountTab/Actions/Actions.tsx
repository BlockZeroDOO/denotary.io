import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PaginationProps, Table } from "antd";

import { Block, Button, Card, RenderActionData, Tag } from "components";
import { getActions, IActionDetailed, Total } from "api";
import { formatDate } from "library";

import { actionColor } from "./utils/actionColor";

import styles from "./Actions.module.sass";

type TotalValue = Total["value"];

export const Actions = () => {
  const [actions, setActions] = useState<IActionDetailed[]>([])
  const [skip, setSkip] = useState(10)
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState<TotalValue>(0)

  const { id } = useParams()
  const navigate = useNavigate()

  const isLoadMoreButtonShowed = actions.length < total

  useEffect(() => {
    setSkip(10)

    if (id) {
      getActions(id, 10, 0, '')
        .then((response) => {
          setActions(response.actions)
          setTotal(response.total.value)
        })
    }
  }, [id]);

  const sendData = async () => {
    if (id) {
      await getActions(id, 10, skip, '')
        .then((response) => {
          setActions([...actions, ...response.actions])
          setSkip(skip + 10)
          setTotal(response.total.value)
        })
    }
  }

  const makeColumns = () => {
    const columns: any[] = []

    if (actions.length === 0) {
      return columns
    }

    columns.push(
      {
        title: '#',
        dataIndex: 'index',
        key: 'index'
      },
      {
        title: 'TrxId',
        dataIndex: 'trxId',
        key: 'trxId'
      },
      {
        title: 'Date',
        dataIndex: 'date',
        key: 'date'
      },
      {
        title: 'Action',
        dataIndex: 'action',
        key: 'action'
      },
      {
        title: 'Data',
        dataIndex: 'data',
        key: 'data'
      }
    )
    return columns
  }

  const makeRows = () => {
    if (actions.length > 0) {
      return actions.map((action, index) => {
        const color = actionColor(action.act?.name)

        return ({
          trxId:
            <a href={`/transaction/${action.trx_id}`}
               onClick={(event) => {
                 event.preventDefault()
                 navigate(`/transaction/${action.trx_id}`)
                 window.scrollTo(0, 0)
               }}
               className={styles.link}
            >
              {action.trx_id.slice(0, 10)}
            </a>,
          date: <div className={styles.date}>{formatDate(action.timestamp, 'yyyy-MM-dd H:mm')}</div>,
          action: <Tag color={color} value={action.act?.name}/>,
          data: <div className={styles.data}><RenderActionData action={action}/></div>,
          key: index,
          index: index + 1
        })
      })
    } else {
      return []
    }
  }

  const changePage: PaginationProps['onChange'] = (page) => {
    setCurrentPage(page)
  };

  return (
    <Block title='actions'>
      <Card className={styles.container}>
        <div className={styles.table}>
          {actions && <Table
              dataSource={makeRows()}
              columns={makeColumns()}
              pagination={{
                current: currentPage,
                onChange: changePage,
                showSizeChanger: true,
              }}
          />}
        </div>

        {
          isLoadMoreButtonShowed &&
          <div className={styles.buttonWrap}>
            <Button
              onClick={() => {
                sendData()
                setCurrentPage(currentPage + 1)
              }}
            >
              load more data
            </Button>
          </div>
        }
      </Card>
    </Block>
  )
}
