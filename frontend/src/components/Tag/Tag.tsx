import React from "react";

import { clsx } from "../../library";

import styles from "./Tag.module.sass";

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
  Blue = 'blue',
  Black = 'black',
  White = 'white'
}

interface ITag {
  color: TagColor
  value: any
  borderRadius?: string
}

export const Tag = ({ color, value, borderRadius }: ITag) => {
  return (
    <span
      className={clsx(styles.container, styles[color])}
      style={{ borderRadius: borderRadius ? `${borderRadius}` : '16px' }}
    >
      {value}
    </span>
  )
}
