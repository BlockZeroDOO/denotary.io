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
  unclaimed: string;
  unpaidBlocks: number;
  rnd: string;
  produce: number;
  join: number;
  skip: number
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
    head: 'Unclaimed',
    value: e => <p>{e.unclaimed}</p>
  },
  {
    head: 'Unpaid Blocks',
    value: e => <Number value={e.unpaidBlocks}/>
  },
  {
    head: 'Rnd',
    value: e => <p>{e.rnd}</p>
  },
  {
    head: 'Produce',
    value: e => <Number value={e.produce}/>
  },
  {
    head: 'Join',
    value: e => <Number value={e.join}/>
  },
  {
    head: 'Skip',
    value: e => <Number value={e.skip}/>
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
                <ProducersTable items={(limit ? info.producers.slice(0, limit) : info.producers).map((prod, index) => ({
                  id: index,
                  name: prod.producer,
                  link: prod.url,
                  status: prod.tag?.toLowerCase() ?? 'unknow',
                  unclaimed: prod.unclaimed,
                  unpaidBlocks: prod.unpaid_blocks,
                  rnd: prod.rnd,
                  produce: prod.blk,
                  join: prod.join_rounds,
                  skip: prod.skip_rounds
                }))}/>
            </div>
        }
      </Block>
    );
  }
);
