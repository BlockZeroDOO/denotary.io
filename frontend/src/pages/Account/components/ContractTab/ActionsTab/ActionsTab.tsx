import React, { useState } from "react";

import { clsx } from "../../../../../library";
import { IContract } from "../../../../../api/getContract";
import { Button, Input } from "../../../../../components";

import styles from "./ActionsTab.module.sass";
import { RenderForm } from "./renderForm";
import { formatStupidData } from "./formatType";
import { RecursiveComponent } from "./RenderFormRecursive";

interface IActionsTab {
  contract: IContract
}

const actionData =
  {
    name: 'configs',
    ricContract: '111',
    type: 'configs'
  }

const structData = [
  {
    name: 'configs',
    base: '',
    fields: [
      {
        name: 'newname',
        type: 'accountname'
      },
      {
        name: 'bid',
        type: 'bid[]'
      },
      {
        name: 'bi',
        type: 'bi[]'
      },
    ]
  },
  {
    name: 'bid',
    base: '',
    fields: [
      {
        name: 'bidField1',
        type: 'string'
      },
      {
        name: 'bidField2',
        type: 'string'
      },
    ]
  },
  {
    name: 'bi',
    base: '',
    fields: [
      {
        name: 'biId',
        type: 'id[]'
      },
      {
        name: 'biName',
        type: 'string'
      },
    ]
  },
  {
    name: 'id',
    base: '',
    fields: [
      {
        name: 'idField1',
        type: 'string'
      },
      {
        name: 'idField2',
        type: 'string'
      },
      {
        name: 'idField3',
        type: 'string'
      },
    ]
  },
]

export const ActionsTab = ({ contract }: IActionsTab) => {
  const [activeIndex, setActiveIndex] = useState(0)

  // const result = formatStupidData(actionData.name, structData);
  // console.log(JSON.stringify(result, null, 2));

  // const result = formatStupidData(actionData.name, structData);
  // console.log(JSON.stringify(result, null, 2));


  // <div className={styles.inputBox} key={index}>
  //   <p className={styles.inputTitle}>{field.name}</p>
  //   <div className={styles.input}>
  //     <Input
  //       placeholder={field.type}
  //       value={inputValue}
  //       onChange={(e) => setInputValue(e.target.value)}
  //     />
  //     <div className={styles.typeBox}>{field.type}</div>
  //   </div>
  // </div>

  // <Button
  //   type="submit"
  //   className={styles.buttonSubmit}
  // >
  //   Submit Transaction
  // </Button>


  // <div className={styles.subForm}>
  //   <div
  //     style={{
  //       display: 'flex',
  //       justifyContent: 'space-between'
  //     }}
  //   >
  //     {fieldIncome.name}
  //     <span style={{ opacity: '.4' }}>{fieldIncome.type}</span>
  //   </div>
  //
  //   {struct.fields.map((field, index) => {
  //     const nested = structData.find((struct) => field.type.slice(0, -2) === struct.name)
  //
  //     if (nested) {
  //       return (
  //         <div>
  //           {makeSubForm(field)}
  //         </div>
  //       )
  //     } else {
  //       return (
  //         <div>
  //           {makeArrEl(struct)}
  //
  //           <Button
  //             className={styles.buttonAdd}
  //             onClick={() => {
  //               // arrEls.push(makeArrEl(struct))
  //             }}
  //           >
  //         <span className={styles.plusIcon}>
  //           <span
  //             className={styles.bar}
  //             style={{
  //               position: 'absolute',
  //               transform: 'rotate(90deg)',
  //               background: 'var(--activeColor)',
  //               height: '8px'
  //             }}
  //           />
  //           <span
  //             className={styles.bar}
  //             style={{
  //               transform: 'rotate(-180deg)',
  //               background: 'var(--activeColor)',
  //               height: '8px'
  //             }}
  //           />
  //         </span>
  //             Add Objects
  //           </Button>
  //         </div>
  //       )
  //     }
  //   })}
  //
  // </div>

  // <div
  //   style={{
  //     display: 'flex',
  //     gap: '4px'
  //   }}
  // >
  //   <div className={styles.subFormInputBox}>
  //
  //     {struct.fields.map((field: any, index: number) =>
  //       <div className={styles.inputBox} key={index}>
  //         <p className={styles.inputTitle}>{field.name}</p>
  //         <div className={styles.input}>
  //           <Input
  //             placeholder={field.name}
  //             value={inputValue}
  //             onChange={() => setInputValue('')}
  //             style={{ background: 'var(--lightThemeColor)' }}
  //           />
  //           <div className={styles.typeBox}>asset</div>
  //         </div>
  //       </div>
  //     )}
  //
  //   </div>
  //   <Button className={styles.closeButton}>
  //     <span className={styles.bar} style={{ position: 'absolute', transform: 'rotate(45deg)' }}/>
  //     <span className={styles.bar} style={{ transform: 'rotate(-45deg)' }}/>
  //   </Button>
  // </div>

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
                onClick={(e) => {
                  setActiveIndex(index)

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
            {/*<RenderForm actionName={contract.actions[activeIndex].name} contract={contract}/>*/}
              <div className={styles.form}>
                  <RecursiveComponent data={formatStupidData(actionData.name, structData)}/>
              </div>
          </div>
      }
    </div>
  )
}
