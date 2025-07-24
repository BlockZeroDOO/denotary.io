import React from "react";

import { clsx } from "library";

import styles from "./Input.module.sass";

interface IInput {
  id?: string
  value: string
  placeholder?: string
  name?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  style?: {},
  className?: string
  type?: string
  disabled?: boolean
  readOnly?: boolean
  inputMode?: "search" | "text" | "none" | "email" | "tel" | "url" | "numeric" | "decimal"
}

export const Input = (
  {
    id,
    value,
    placeholder,
    name,
    onChange,
    style = {},
    className,
    type,
    disabled,
    readOnly,
    inputMode,
  }: IInput) => {

  return (
    <input
      id={id}
      type={type}
      value={value}
      placeholder={placeholder}
      name={name}
      onChange={onChange}
      className={clsx(styles.container, className)}
      style={{ ...style }}
      disabled={disabled}
      readOnly={readOnly}
      inputMode={inputMode}
    />
  )
}


