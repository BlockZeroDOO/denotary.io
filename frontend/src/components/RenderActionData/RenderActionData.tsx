import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { IActionDetailed } from "api";
import { clsx } from "library";

import { Tag, TagColor } from "../Tag";

import styles from "./RenderActionData.module.sass";
import { extractLastPartOfUrl } from "../../helpers";

interface IRenderActionData {
  action: IActionDetailed
}

export const RenderActionData = ({ action }: IRenderActionData) => {
  const [collapsed, setCollapsed] = useState(true)

  const navigate = useNavigate()

  const actionType = action.act.name
  const actionData = action.act.data

  const handleClick = () => {
    setCollapsed(!collapsed)
  }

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
            href={`/account/${actionData.from}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/account/${actionData.from}`)
              window.scrollTo(0, 0)
            }}

            className={styles.name}
            style={{ color: 'var(--activeColor)' }}
          >
            {actionData.from}
          </a>
          →
          <a
            href={`/account/${actionData.to}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/account/${actionData.to}`)
              window.scrollTo(0, 0)
            }}

            className={styles.name}
            style={{ color: 'var(--activeColor)' }}
          >
            {actionData.to}
          </a>
        </span>

        <span className={styles.quantity}>{actionData.quantity}</span>
        <span>{actionData.memo}</span>
      </div>
    )
  } else if (actionType === 'update') {
    return (
      <div className={styles.row}>
        <div>
          contract:
          <a
            href={`/account/${actionData.contract}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/account/${actionData.contract}`)
              window.scrollTo(0, 0)
            }}

            className={styles.name}
            style={{ color: 'var(--activeColor)' }}
          >
            {actionData.contract}
          </a>
        </div>

        <div>
          price: <Tag color={TagColor.Red} value={actionData.price} borderRadius='4px'/>
        </div>
      </div>
    )
  } else if (actionType === 'delegatebw') {
    return (
      <div className={styles.box}>
        <div className={styles.row}>
          <div>amount: {actionData.amount}</div>
          <div>CPU: <Tag color={TagColor.Lightgreen} value={actionData.stake_cpu_quantity} borderRadius='4px'/></div>
          <div>NET: <Tag color={TagColor.Lightgreen} value={actionData.stake_net_quantity} borderRadius='4px'/></div>
        </div>
        <div className={styles.row}>
          <span>
            <a
              href={`/account/${actionData.from}`}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/account/${actionData.from}`)
                window.scrollTo(0, 0)
              }}

              className={styles.name}
              style={{ color: 'var(--activeColor)' }}
            >
              {actionData.from}
            </a>
            →
            <a
              href={`/account/${actionData.receiver}`}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/account/${actionData.receiver}`)
                window.scrollTo(0, 0)
              }}

              className={styles.name}
              style={{ color: 'var(--activeColor)' }}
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
      <div className={styles.row}>
        <div>
          contract:
          <a
            href={`/account/${actionData.contract}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/account/${actionData.contract}`)
              window.scrollTo(0, 0)
            }}

            className={styles.name}
            style={{ color: 'var(--activeColor)' }}
          >
            {actionData.contract}
          </a>
        </div>
        <div>quantity: <Tag color={TagColor.Gold} value={actionData.quantity} borderRadius='4px'/></div>
      </div>
    )
  } else if (actionType === 'issue') {
    return (
      <div className={styles.row}>
        <div>
          to:
          <a
            href={`/account/${actionData.to}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`/account/${actionData.to}`)
              window.scrollTo(0, 0)
            }}

            className={styles.name}
            style={{ color: 'var(--activeColor)' }}
          >
            {actionData.to}
          </a>
        </div>

        <div>
          quantity: <Tag color={TagColor.Darkgreen} value={actionData.quantity} borderRadius='4px'/>
        </div>

        <div>
          memo: {actionData.memo}
        </div>
      </div>
    )
  } else if (actionType === 'swapped') {
    const keys = Object.keys(actionData)

    return (
      <div className={styles.box}>
        {keys.map((key) => {
          const hasSwap = key === 'swapout' && actionData[key] !== ''
          const isLink = key === 'to' || hasSwap || key === 'trxid' || key === 'from'
          const isInternal = actionData[key].slice(0, 4) !== 'http'

          return (
            <div className={styles.item} key={key}>
              <b>{key}:</b>

              {isLink
                ?
                <div className={styles.truncate}>
                  <a
                    className={styles.link}
                    href={isInternal ? `/account/${actionData[key]}` : actionData[key]}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {extractLastPartOfUrl(actionData[key])}
                  </a>
                </div>
                : actionData[key]
              }
            </div>
          )
        })}
      </div>
    )
  } else if (actionType === 'swapin') {
    const keys = Object.keys(actionData)

    return (
      <div className={styles.box}>
        {keys.map((key) => {
          const isLink = key === 'to' || key === 'trxid' || key === 'from'
          const isInternal = actionData[key].slice(0, 4) !== 'http'

            return (
              <div className={styles.item} key={key}>
                <b>{key}:</b>

                  {isLink
                    ?
                    <div className={styles.truncate}>
                      <a
                        className={styles.link}
                        href={isInternal ? `/account/${actionData[key]}` : actionData[key]}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {extractLastPartOfUrl(actionData[key])}
                      </a>
                    </div>
                    : actionData[key]
                  }
              </div>
            )
            })}
          </div>
      )
  } else if (actionType === 'swapout') {
    const keys = Object.keys(actionData)

    return (
      <div className={styles.box}>
        {keys.map((key) => {
          const isLink = key === 'to' || key === 'from'
          const isInternal = actionData[key].slice(0, 4) !== 'http'

          return (
            <div className={styles.item} key={key}>
              <b>{key}:</b>

              {isLink
                ?
                <div className={styles.truncate}>
                  <a
                    className={styles.link}
                    href={isInternal ? `/account/${actionData[key]}` : actionData[key]}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {extractLastPartOfUrl(actionData[key])}
                  </a>
                </div>
                : actionData[key]
              }
          </div>
          )
      })}
      </div>
      )
  } else {
    return (
      <div className={styles.box}>
        {renderItem(actionData, collapsed, handleClick)}
      </div>
    )
  }
}

const renderItem = (actionData: any, collapsed: boolean, handleClick: () => void) => {

  let draw = []

  for (const obj in actionData) {

    if (typeof actionData[obj] !== 'object') {
      draw.push(
        <div key={'s_' + draw.length} className={styles.item}>
          <b>{obj}: </b>
          <p
            className={collapsed ? styles.collapsedText : styles.fullText}
          >
            {obj === 'base64'
              ?
              <img
                src={`data:image/png;base64,${actionData[obj]}`}
                alt='nft'
                style={{ width: '64px', height: '64px', objectFit: 'cover' }}
              />
              :
              actionData[obj]
            }
          </p>
          {
            collapsed && (obj === 'abi' || obj === 'code')
            &&
              <button
                  className={styles.ellipsis}
                  onClick={handleClick}
              >
                  ...
              </button>
          }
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
            className={clsx(styles.subItem, styles.subItemObject)}
          >

            {Object.entries(el).map((el, elIndex) => {
                if (typeof el[1] === 'object') {

                  return renderSubItem(el[1], true)
                } else {

                  return (
                    <div key={elIndex} style={{ marginLeft: nested ? '15px' : '0' }}>
                      <>
                        <b>{el[0]}: </b>
                        {el[1]}
                      </>
                    </div>
                  )
                }
              }
            )}

          </div>
        )
      } else {

        return (
          <div
            key={dataIndex}
            className={styles.subItem}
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
            <b className={styles.subItem}>
              {key} {Array.isArray(value) && <span>[ ]</span>}:
            </b>
          </div>
        )
        if (value === null) {
          value = 'null'
        } else {

          nestedObjects.push(renderSubItem(value, true))
        }
      } else {

        if (typeof data === 'boolean') {
          value = value ? 'true' : 'false'
        }

        nestedObjects.push(
          <div
            key={key}
            className={styles.subItem}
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
