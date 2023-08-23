import React from "react";

import styles from "./CheckBox.module.sass";

interface ICheckBox {
  checked: boolean
  label: string
  onChange: (value: boolean) => void
}

export const CheckBox = ({ checked, label, onChange }: ICheckBox) => {
  return (
    <div
      className={styles.container}
      onClick={() => onChange(!checked)}
    >
      {label}
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onChange(!checked)}
      />
      <span className={styles.checkmark}/>
    </div>
  )
}
