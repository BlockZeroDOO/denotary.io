import React from "react";

import styles from "./Tag.module.sass";
import { clsx } from "../../library";

export enum TagColor {
  None = 'none',
  BlueInverse = 'blueInverse',
  Gold = 'gold',
  Geekblue = 'geekblue',
  Purple = 'purple',
  Red = 'red',
  Lime = 'lime',
  Lightgreen = 'lightgreen',
  Green = 'green',
  Darkgreen = 'darkgreen',
  Blue = 'blue'
}

interface ITag {
  color: TagColor
  value: string
}

export const Tag = ({ color, value }: ITag) => {
  return (
    <div className={clsx(styles.container, styles[color])}>{value}</div>
  )
}
