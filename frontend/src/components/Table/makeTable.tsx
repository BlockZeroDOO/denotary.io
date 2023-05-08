import { clsx } from "library/clsx";
import { fc, TFC } from "library/fc";
import { createElement, FC, forwardRef, Fragment, ReactNode } from "react";

import styles from "./Table.module.sass";

interface ITableCell<I extends object> {
  head?: TFC<ReactNode, [cell: ITableCell<I>, index: number, cells: ITableCell<I>[]]>;
  headClassName?: TFC<string, [cell: ITableCell<I>, index: number, cells: ITableCell<I>[]]>;
  foot?: TFC<ReactNode, [cell: ITableCell<I>, index: number, cells: ITableCell<I>[]]>;
  footClassName?: TFC<string, [cell: ITableCell<I>, index: number, cells: ITableCell<I>[]]>;
  className?: TFC<string, [item: I, index: number, data: I[], cells: ITableCell<I>[]]>;
  value: TFC<ReactNode, [item: I, index: number, data: I[], cells: ITableCell<I>[]]>;
}

interface ITableOptions<I extends object> {
  itemKey?: TFC<string, [item: I, index: number, data: I[], cells: ITableCell<I>[]]>;
}

export function makeTable<I extends object>(
  cells: ITableCell<I>[],
  options: ITableOptions<I> = {}
) {
  const hasHead = !!cells.find(e => e.head);
  const hasFoot = !!cells.find(e => e.foot);

  const THead: FC = () => (
    <thead>
      <tr>
        {createElement(Fragment, {}, ...cells.map((cell, i) => (
          <th
            className={fc(cell.headClassName, cell, i, cells)}>
            <div className={styles.cont}>
              {fc(cell.head, cell, i, cells) ?? '-'}
            </div>
          </th>
        )))}
      </tr>
    </thead>
  );

  const TFoot: FC = () => (
    <tfoot>
      <tr>
        {createElement(Fragment, {}, ...cells.map((cell, i) => (
          <th
            className={fc(cell.footClassName, cell, i, cells)}>
            {fc(cell.foot, cell, i, cells) ?? '-'}
          </th>
        )))}
      </tr>
    </tfoot>
  );

  const TRow: FC<{ item: I; items: I[]; i: number; }> = ({ item, items, i }) => {
    return (
      <tr>
        {createElement(Fragment, {}, ...cells.map((cell, j) => (
          <td className={fc(cell.className, item, i, items, cells)}>
            {fc(cell.value, item, i, items, cells) ?? '-'}
          </td>
        )))}
      </tr>
    );
  };

  type TTableProps = TForwardProps<{
    items: I[];
    noData?: ReactNode;
  }, 'table', 'children'>;

  return (
    forwardRef<HTMLTableElement, TTableProps>(
      ({ items, noData = <p>No data</p>, className, ...props }, ref) => {
        return (
          <table ref={ref} className={clsx(styles.table, className)} {...props}>
            {hasHead ? <THead /> : null}

            <tbody>
              {items.length ? (
                createElement(Fragment, {}, ...items.map((item, i) => (
                  <TRow key={fc(options.itemKey, item, i, items, cells)} {...{ item, items, i }} />
                )))
              ) : (
                <tr>
                  <td data-nodata colSpan={cells.length}>
                    {noData}
                  </td>
                </tr>
              )}
            </tbody>

            {hasFoot ? <TFoot /> : null}
          </table>
        );
      }
    )
  );
}