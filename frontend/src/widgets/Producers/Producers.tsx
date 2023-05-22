import { Block } from "components/Block";
import { Card } from "components/Card";
import { Number } from "components/Number";
import { makeTable } from "components/Table";
import { clsx } from "library/clsx";
import { forwardRef } from "react";
import { infoStorage } from "storage/info";

import { ReactComponent as IconLink } from "./img/iconLink.svg";
import styles from "./Producers.module.sass";

export type TProducersProps = TForwardProps<{
  limit?: number;
}, 'div', 'title' | 'children'>;

interface IProducerItem {
  id: number;
  name: string;
  link: string;
  status: string;
  totalVotes: number;
  rate: number;
  unpaidBlocks: number;
}

const ProducersTable = makeTable<IProducerItem>([
  {
    head: '#',
    className: styles.firstCell,
    headClassName: styles.firstCell,
    value: (_, i) => i + 1
  },
  {
    head: 'Name',
    value: e => e.name
  },
  {
    head: 'Link',
    value: e => <a href={e.link} ><IconLink /></a>
  },
  {
    head: 'Status',
    className: styles.tableStatus,
    value: e => <span className={clsx(styles.status, styles[e.status])}>{e.status}</span>
  },
  {
    head: 'Total Votes',
    value: e => <Number value={e.totalVotes} />
  },
  {
    head: 'Rate',
    value: e => <><Number value={e.rate} precision={12} />%</>
  },
  {
    head: 'Unpaid Blocks',
    value: e => <Number value={e.unpaidBlocks} />
  },
], {
  itemKey: (item) => item.id?.toString() ?? 'unknow'
});

export const Producers = forwardRef<HTMLDivElement, TProducersProps>(
  (
    {
      limit,
      ...props
    },
    ref
  ) => {
    const [info] = infoStorage.useState();

    return (
      <Block ref={ref} title="Producers" {...props}>
        <Card overflow={{ x: 'auto' }}>
          <ProducersTable items={(limit ? info.producers.slice(0, limit) : info.producers).map(prod => ({
            id: prod.index,
            name: prod.owner,
            link: prod.url,
            status: prod.tag?.toLowerCase() ?? 'unknow',
            totalVotes: prod.total_votes,
            rate: prod.rate,
            unpaidBlocks: prod.unpaid_blocks
          }))} />
        </Card>
      </Block>
    );
  }
);