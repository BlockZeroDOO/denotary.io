import { forwardRef } from "react";
import { useLocation } from "react-router-dom";

import { infoStorage } from "storage/info";
import { Block, makeTable, Number, Tag, TagColor } from "../../components";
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
    value: e =>
      <a
        href={`/account/${e.name}/`}
        style={{ color: 'var(--activeColor)' }}
      >
        {e.name}
      </a>
  },
  {
    head: 'Link',
    value: e => <a href={e.link}><IconLink/></a>
  },
  {
    head: 'Status',
    className: styles.tableStatus,
    value: e => <Tag
      color={
        e.status === 'active' ? TagColor.Green
          : e.status === 'producer' ? TagColor.Purple
            : e.status === 'rotated' ? TagColor.Geekblue
              : e.status === 'standby' ? TagColor.Red
                : TagColor.None
      }
      value={e.status}
    />
  },
  {
    head: 'Total Votes',
    value: e => <Number value={e.totalVotes}/>
  },
  {
    head: 'Rate',
    value: e => <><Number value={e.rate} precision={4}/>%</>
  },
  {
    head: 'Unpaid Blocks',
    value: e => <Number value={e.unpaidBlocks}/>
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

    const location = useLocation()

    const isProducersPage = location.pathname === '/producers'

    return (
      <Block ref={ref} {...props}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>Producers</h3>

          {!isProducersPage && <a className={styles.link} href={'/producers'}>View All</a>}
        </div>

        {info.producers &&
            <div style={{ overflowX: 'auto' }}>
                <ProducersTable items={(limit ? info.producers.slice(0, limit) : info.producers).map(prod => ({
                  id: prod.index,
                  name: prod.owner,
                  link: prod.url,
                  status: prod.tag?.toLowerCase() ?? 'unknow',
                  totalVotes: prod.total_votes,
                  rate: prod.rate,
                  unpaidBlocks: prod.unpaid_blocks
                }))}/>
            </div>
        }
      </Block>
    );
  }
);
