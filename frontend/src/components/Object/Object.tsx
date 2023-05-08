import { clsx } from "library/clsx";
import { createElement, forwardRef, Fragment, useState } from "react";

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
    const isArray = Array.isArray(data);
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
                {open ? 'ᐯ' : 'ᐳ'}
              </span>
            ) : null
          }
          <span data-name>{JSON.stringify(name)}</span>
          <span data-op>:</span>
          {
            items.length ? (
              <>
                <span data-op>{isArray ? '[' : '{'}</span>
                {!open ? (
                  <>
                    <span data-ops>{'. . .'}</span>
                    <span data-op>{isArray ? ']' : '}'}</span>
                  </>
                ) : null}
                <span data-comment>{items.length} items</span>
              </>
            ) : (
              <>
                <span data-comment>{typeof data}</span>
                <span data-value data-type={typeof data}>{JSON.stringify(data)}</span>
              </>
            )
          }
        </p>

        {
          items.length ? (
            open ? (
              <div data-content>
                {createElement(Fragment, {}, ...items.map(([name, data]) => (
                  <ObjectViewer defaultOpen={defaultOpen === 'open-all' ? "open-all" : 'close'} {...{ name, data }} />
                )))}
              </div>
            ) : null
          ) : null
        }

        <p>
          {
            items.length ? (
              <>
                {open ? (
                  <>
                    <span data-op>{isArray ? ']' : '}'}</span>
                  </>
                ) : null}
              </>
            ) : null
          }
        </p>
      </div>
    );
  }
);