import React from "react";

import { clsx } from "library";

import styles from "./Input.module.sass";

interface IInput {
  value: string
  placeholder?: string
  name?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  style?: {},
  className?: string
  type?: string
  disabled?: boolean
}

export const Input = (
  {
    value,
    placeholder,
    name,
    onChange,
    style = {},
    className,
    type,
    disabled
  }: IInput) => {

  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      name={name}
      onChange={onChange}
      className={clsx(styles.container, className)}
      style={{ ...style }}
      disabled={disabled}
    />
  )
}


