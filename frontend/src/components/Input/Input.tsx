import React from "react";

import styles from "./Input.module.sass";

interface IInput {
  value: string
  placeholder?: string
  name?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  style?: {}
}

export const Input = (
  {
    value,
    placeholder,
    name,
    onChange,
    style = {}
  }: IInput) => {

  return (
    <input
      type='text'
      value={value}
      placeholder={placeholder}
      name={name}
      onChange={onChange}
      className={styles.container}
      style={{ ...style }}
    />
  )
}


