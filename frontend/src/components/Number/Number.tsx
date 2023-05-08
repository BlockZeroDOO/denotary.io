import { useObject } from "hooks/useObject";
import { FC, forwardRef, useCallback, useEffect, useRef } from "react";

import styles from "./Number.module.sass";

export type TNumber = {
  value: number;
  precision?: number;
  speed?: number;
};

export const Number: FC<TNumber> =
  ({
    value,
    precision = 0,
    speed = 100
  }) => {
    const ref = useRef<HTMLSpanElement>(null);

    const valueState = useObject({
      currentValue: 0,
      needValue: 0,
      lastTime: 0
    });

    const setValue = useCallback((v: number) => {
      const { current: el } = ref;
      if (!el) return;
      const value = typeof precision === 'number' ? v.toFixed(precision) : v.toString();

      if (el.innerText !== value)
        el.innerText = value;
    }, []);

    useEffect(() => {
      let work = true;

      const update = () => {
        const { currentValue, needValue, lastTime } = valueState;

        if (currentValue !== needValue) {
          const delta = needValue - currentValue;
          const deltaTime = (performance.now() - lastTime) / speed;

          if (deltaTime >= 1) {
            valueState.currentValue = valueState.needValue;
            setValue(currentValue);
          } else {
            setValue(currentValue + delta * deltaTime);
          }
        } else {
          setValue(currentValue);
        }

        if (work)
          requestAnimationFrame(update);
      };

      update();

      return () => {
        work = false;
      };
    }, [speed]);

    useEffect(() => {
      const { current: el } = ref;
      valueState.currentValue = +(el?.innerText ?? 0);
      valueState.lastTime = performance.now();
      valueState.needValue = value;
    }, [value]);


    return (
      <span ref={ref} className={styles.number}>0</span>
    );
  };
