import React from "react";

import styles from "./CheckBox.module.sass";

interface ICheckBox {
  checked: boolean
  label: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const CheckBox = ({ checked, label, onChange }: ICheckBox) => {
  return (
    <div className={styles.container}>
      {label}
      <input type="checkbox" checked={checked} onChange={onChange}/>
      <span/>
    </div>
  )
}
