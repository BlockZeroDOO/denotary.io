import { Number } from "components/Number";
import { clsx } from "library/clsx";
import { forwardRef } from "react";

import styles from "./NumberValue.module.sass";

export type NumberValueProps = TForwardProps<{
  title: string;
  value: number;
  prefix?: string;
  precision?: number;
  sufix?: string;
  speed?: number;
}, 'div', 'children'>;

export const NumberValue = forwardRef<HTMLDivElement, NumberValueProps>(
  (
    {
      title,
      value,
      precision = 0,
      prefix,
      sufix,
      speed = 100,
      className
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={clsx(styles.number, className)}
      >
        <p>{title}</p>
        <p>
          {prefix ? <span>{prefix}</span> : null}

          <span>
            <Number {...{ value, precision, speed }} />
          </span>

          {sufix ? <span>{sufix}</span> : null}
        </p>
      </div>
    );
  }
);