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
            <span>{obj} {Array.isArray(actionData[obj]) && <span>[ ]</span>}:</span>
          </React.Fragment>
        );

        // if (actionData[obj].length) {
        //   for (const it in actionData[obj]) {
        //     renderSubItem(actionData[obj][it], draw)
        //   }
        // } else {

        // renderSubItem(actionData[obj], draw)
        draw.push(renderSubItem(actionData[obj]))

        // }
      } catch (e) {
      }
    }
  }
  return draw
}

const renderSubItem = (data: any): any => {
  console.log('data ', data)

  if (Array.isArray(data)) {
    console.log('data is array')

    return data.map((el) => {

      if (typeof el === 'object') {
        console.log('el of array is object')

        return (
          <div key={Math.random()} className={clsx(styles.subitem, styles.subitemObject)}>

            {Object.entries(el).map((el) =>
              <div key={Math.random()}>
                <>
                  <b>{el[0]}: </b>{el[1]}
                </>
              </div>
            )}

          </div>
        )
      } else {
        console.log('el of array is simple value ', el)

        return (
          <div key={Math.random()} className={styles.subitem}>
            <b>{el}</b>
          </div>
        )
      }
    })
  } else if (typeof data === 'object') {
    console.log('data is object')

    let subobjects = []

    for (let [key, value] of Object.entries(data)) {

      if (typeof value === 'object') {
        console.log('value of data is object')

        subobjects.push(renderSubItem(value))
      } else {
        console.log('value of data is simple value')

        subobjects.push(
          <div key={Math.random()} className={styles.subitem}>
            <>
              <b>{key}: </b>
              {value}
            </>
          </div>
        )
      }
    }

    return subobjects

  } else {
    return (
      <div>
        {data}yyyyy
      </div>
    )
  }
}


// const renderSubItem1 = (data: any, result: any[]) => {
//   console.log('data ', data)
//
//   if (Array.isArray(data)) {
//
//     data.map((el) => {
//       if (typeof el === 'object') {
//         renderSubItem(el, result)
//       } else {
//         result.push(
//           <React.Fragment key={'ss_' + result.length}>
//             <b className={styles.subitem}>{el}</b>
//           </React.Fragment>
//         )
//       }
//     })
//   } else if (typeof data === 'object') {
//
//     for (let [key, value] of Object.entries(data)) {
//       if (Array.isArray(value)) {
//
//         result.push(
//           <React.Fragment key={'ss_' + result.length}>
//             <b className={styles.subitem}>{key}[ ]:</b>
//
//             <div
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column'
//               }}
//             >
//               {value.map((el, index) =>
//                 <span
//                   key={index}
//                   style={{ marginLeft: '30px' }}
//                 >
//                   {typeof el === 'object'
//                     ?
//                     <div className={styles.defaultRender}>
//
//                       {Object.entries(el).map((el) =>
//                         <div key={`${index}${el}`}>
//                           <>
//                             <b>{el[0]}: </b>
//                             {el[1]}
//                           </>
//                         </div>
//                       )}
//
//                     </div>
//                     :
//                     el}
//                 </span>
//               )}
//             </div>
//           </React.Fragment>
//         )
//
//       } else if (typeof value === 'object') {
//
//         result.push(
//           <React.Fragment key={'ss_' + result.length}>
//             здесь должен быть объект subitem
//           </React.Fragment>
//         )
//       } else {
//
//         if (typeof value === 'boolean') {
//           value = value ? 'true' : 'false'
//         }
//
//         result.push(
//           <div
//             key={'ss_' + result.length}
//             style={{
//               display: 'flex',
//               gap: '5px',
//               borderBottom: '1px solid red',
//               paddingBottom: '10px'
//             }}
//             className={styles.subitem}
//           >
//             <>
//               <b>{key}: </b>
//               {value}
//             </>
//           </div>
//         )
//       }
//     }
//   } else {
//     result.push(
//       <div key={'ss_' + result.length} className={styles.subitem}>
//         <b>{data}</b>
//       </div>
//     )
//   }
//
//   return result
// }


// function renderSubItem1(data: any, draw: any, margin: number) {
//   if (typeof data != 'object') {
//     draw.push(
//       <React.Fragment key={'ss_' + draw.length}>
//         <div style={{ marginLeft: margin + "px" }}>
//           <b>{data}</b>
//         </div>
//       </React.Fragment>
//     );
//   } else {
//     for (let [name, value] of Object.entries(data)) {
//       if (typeof value[name] != 'object') {
//
//         if (typeof value == 'boolean') {
//           if (value) {
//             value = 'true'
//           } else {
//             value = 'false'
//           }
//         }
//
//         if (typeof value != 'object') {
//           draw.push(
//             <React.Fragment key={'sss_' + draw.length}>
//               <div key={'ssd_' + draw.length} style={{ marginLeft: margin + "px" }}>
//                 <b>{name}:</b> {value}
//               </div>
//             </React.Fragment>
//           );
//         } else {
//           draw.push(
//             <React.Fragment key={'sss_' + draw.length}>
//               {name}
//             </React.Fragment>
//           );
//
//           if (value?.length) {
//             for (const it in value) {
//               draw = renderSubItem(value[it], draw, margin + 15)
//             }
//           } else {
//             draw = renderSubItem(value, draw, margin + 15)
//           }
//         }
//
//       } else {
//         draw.push(
//           <React.Fragment key={'sss_' + draw.length}>
//             {name}
//           </React.Fragment>
//         );
//
//         if (value.length) {
//           for (const it in value) {
//             draw = renderSubItem(value[it], draw, margin + 15)
//           }
//         } else {
//           draw = renderSubItem(value, draw, margin + 15)
//         }
//       }
//     }
//   }
//   return draw
// }
