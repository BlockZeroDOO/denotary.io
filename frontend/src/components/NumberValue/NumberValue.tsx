import { forwardRef } from "react";

import { Number } from "components";
import { clsx } from "library/clsx";

import styles from "./NumberValue.module.sass";

export type NumberValueProps = TForwardProps<{
  title: string;
  value: number;
  prefix?: string;
  precision?: number;
  sufix?: string;
  speed?: number;
  isLight?: boolean;
}, 'div', 'children'>;

export const NumberValue = forwardRef<HTMLDivElement, NumberValueProps>(
  (
    {
      title,
      value,
      precision = 0,
      prefix,
      sufix,
      speed,
      className,
      isLight = false,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={className}
      >
        <p className={clsx(styles.title, [styles.blue, isLight])}>{title}</p>
        <p className={styles.numBox}>
          {prefix ? <span className={styles.extra}>{prefix}</span> : null}

          <span className={styles.num}>
          <Number {...{ value, precision, speed }} />
          </span>

          {sufix ? <span className={styles.extra}>{sufix}</span> : null}
        </p>
      </div>
    );
  }
);
