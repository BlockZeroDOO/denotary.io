import React from "react";

import styles from "./Input.module.sass";

interface IInput {
  value: string
  placeholder?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  style?: {}
}

export const Input = (
  {
    value,
    placeholder,
    onChange,
    style = {}
  }: IInput) => {

  return (
    <input
      type='text'
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className={styles.container}
      style={{ ...style }}
    />
  )
}


