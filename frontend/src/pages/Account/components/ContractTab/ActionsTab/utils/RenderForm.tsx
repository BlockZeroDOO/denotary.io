import React, { useState } from "react";

import { Button, Input } from "../../../../../../components";

import styles from "../ActionsTab.module.sass";

interface IItems {
  id: number,
  name: string,
  type: string
}

interface IItemsForm {
  field: any,
  id: number,
  path: string,
  index: number,
  deleteItem: (id: number) => void
}

export const RecursiveFormComponent = ({ data, path }: { data: any, path: string }) => {
  return (
    <>
      {data.fields.map((field: any) => {
        if (field?.fields) {
          return (
            <SubForm field={field} key={field.name} path={path}/>
          )
        } else {
          return (
            <InputBox field={field} name={`${path}${field.name}`} key={field.name}/>
          )
        }
      })}
    </>
  );
};

const InputBox = ({ field, name }: any) => {
  const [inputValue, setInputValue] = useState('')

  return (
    <div className={styles.inputBox}>
      <p className={styles.inputTitle}>{field.name}</p>

      <div className={styles.input}>
        <Input
          name={name}
          placeholder={field.type}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <div className={styles.typeBox}>{field.type}</div>
      </div>
    </div>
  )
}

const SubForm = ({ field, path }: any) => {
  const [items, setItems] = useState<IItems[]>([])

  const addItem = (name: string) => {
    let nextId = 1

    if (items.length > 0) {
      const lastItem = items[items.length - 1]
      nextId = lastItem.id + 1
    }

    const newItems = [...items, { id: nextId, name: name, type: 'asset' }];
    setItems(newItems);
  }

  const deleteItem = (id: number) => {
    const newItems = items.filter((item) => item.id !== id)
    setItems(newItems);
  }

  const hasNestedFields = field.fields.find((subField: any) => !!subField?.fields)
  const newPath = path + `${field.name}.`

  return (
    <div className={styles.subForm}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {field.name}
        <span style={{ opacity: '.4' }}>{field.name} [ ]</span>
      </div>

      {hasNestedFields
        ? <RecursiveFormComponent data={field} path={newPath}/>
        :
        <>
          {items.map((item, index) =>
            <ItemsForm
              field={field}
              id={item.id}
              deleteItem={deleteItem}
              key={item.id}
              path={newPath}
              index={index}
            />
          )}

          <div
            className={styles.buttonAdd}
            onClick={() => addItem(field.name)}
          >
            <span className={styles.plusIcon}>
              <span className={styles.bar} style={{
                position: 'absolute',
                transform: 'rotate(90deg)',
                background: 'var(--activeColor)',
                height: '8px'
              }}/>
              <span className={styles.bar}
                    style={{ transform: 'rotate(-180deg)', background: 'var(--activeColor)', height: '8px' }}/>
            </span>
            Add Objects
          </div>
        </>
      }
    </div>
  )
}

const ItemsForm = ({ field, id, deleteItem, path, index }: IItemsForm) => {
  const newPath = path + `[${index}].`

  return (
    <div style={{ display: 'flex', gap: '4px' }} key={id}>
      <Item field={field} path={newPath}/>

      <Button
        className={styles.deleteButton}
        onClick={() => deleteItem(id)}
      >
        <span className={styles.bar} style={{ position: 'absolute', transform: 'rotate(45deg)' }}/>
        <span className={styles.bar} style={{ transform: 'rotate(-45deg)' }}/>
      </Button>
    </div>
  )
}

const Item = ({ field, path }: any) => {
  return (
    <div className={styles.subFormInputBox}>
      <RecursiveFormComponent data={field} path={path}/>
    </div>
  )
}
