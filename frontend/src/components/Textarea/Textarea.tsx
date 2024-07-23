import React from "react";

import styles from "./Textarea.module.sass";

interface ITextarea {
  value: string
  placeholder?: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void,
  style?: {}
}

export const Textarea = (
  {
    value,
    placeholder,
    onChange,
    style = {}
  }: ITextarea) => {

  return (
    <textarea
      className={styles.container}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      style={{ ...style }}
    />
  )
}
