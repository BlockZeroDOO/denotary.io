import React, { forwardRef, useState } from "react";

import { ReactComponent as SearchIcon } from "../../assets/icons/searchIcon.svg";
import { Input } from "../Input";

import styles from "./Search.module.sass";

export const Search = forwardRef<HTMLDivElement>(({}, ref) => {
  const [inputValue, setInputValue] = useState('')

  return (
    <div
      className={styles.container}
      ref={ref}
    >
      <SearchIcon className={styles.icon}/>

      <Input
        value={inputValue}
        placeholder='Search...'
        onChange={e => setInputValue(e.target.value)}
      />
    </div>
  )
})
