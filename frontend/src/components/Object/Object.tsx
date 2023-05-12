import { clsx } from "library/clsx";
import { type } from "library/type";
import { createElement, forwardRef, Fragment, useState } from "react";

import { ReactComponent as IconArrow } from "./img/iconArrow.svg";
import styles from "./Object.module.sass";

export type TObjectProps = TForwardProps<{
  name?: string | number;
  data: any;
  defaultOpen?: 'open' | 'open-all' | 'close';
}, 'div'>;

export const ObjectViewer = forwardRef<HTMLDivElement, TObjectProps>(
  (
    {
      name = 'root',
      data,
      defaultOpen = 'close',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = useState(defaultOpen.indexOf('open') == 0 ? true : false);
    const chars = ['{}', '[]'][+Array.isArray(data)];
    const items = Array.isArray(data) ? (
      data.map((e, i) => [i, e] as [string | number, any])
    ) : (
      (data && typeof data === 'object') ? (
        Object.entries(data)
      ) : []
    );

    return (
      <div ref={ref} className={clsx(styles.object, className)} {...props}>
        <p data-select={items.length || undefined} onClick={() => items.length && setOpen(v => !v)}>
          {
            items.length ? (
              <span data-arrow>
                <IconArrow data-open={open || undefined} />
              </span>
            ) : null
          }
          <span data-name>{JSON.stringify(name)}</span>
          <span data-op>:</span>
          <span data-comment>{type(data)}</span>
          {
            items.length ? (
              <>
                <span data-op>{chars[0]}</span>
                {!open ? (
                  <>
                    <span data-ops>{'. . .'}</span>
                    <span data-op>{chars[1]}</span>
                  </>
                ) : null}
                <span data-comment>{items.length} items</span>
              </>
            ) : (
              <>
                <span data-type={typeof data}>{JSON.stringify(data)}</span>
              </>
            )
          }
        </p>

        {
          items.length ? (
            open ? (
              <>
                <div data-content>
                  {createElement(Fragment, {}, ...items.map(([name, data]) => (
                    <ObjectViewer defaultOpen={defaultOpen === 'open-all' ? "open-all" : 'close'} {...{ name, data }} />
                  )))}
                </div>
                <p>
                  <span data-op />
                  <span data-op>{chars[1]}</span>
                </p>
              </>
            ) : null
          ) : null
        }
      </div>
    );
  }
);