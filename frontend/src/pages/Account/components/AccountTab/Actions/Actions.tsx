import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Virtuoso } from "react-virtuoso";
import { throttle } from "lodash";

import { Block, Card, RenderActionData, Tag } from "components";
import { getActions, IActionDetailed } from "api";
import { formatDate } from "library";

import { actionColor } from "./utils/actionColor";
import styles from "./Actions.module.sass";

export const Actions = () => {
  const [actions, setActions] = useState<IActionDetailed[]>([]);
  const { id } = useParams();
  const navigate = useNavigate();

  const totalRef = useRef(0);
  const skipRef = useRef(0);
  const loadingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (!id || loadingRef.current) return;
    if (skipRef.current >= totalRef.current && totalRef.current !== 0) return;

    loadingRef.current = true;

    try {
      const response = await getActions(id, 10, skipRef.current, "");
      setActions((prev) => [...prev, ...response.actions]);
      skipRef.current += response.actions.length;
      totalRef.current = response.total.value;
    } catch (e) {
      console.error("Error loading actions", e);
    } finally {
      loadingRef.current = false;
    }
  }, [id]);

  const throttledLoadMore = useCallback(throttle(loadMore, 500), [loadMore]);

  useEffect(() => {
    if (id) {
      setActions([]);
      skipRef.current = 0;
      totalRef.current = 0;
      loadMore();
    }
  }, [id, loadMore]);

  const renderRow = (index: number, action: IActionDetailed) => {
    const color = actionColor(action.act?.name);

    return (
      <div className={styles.row} key={index}>
        <div>{index + 1}</div>
        <div>
          <a
            href={`/transaction/${action.trx_id}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/transaction/${action.trx_id}`);
              window.scrollTo(0, 0);
            }}
            className={styles.link}
          >
            {action.trx_id.slice(0, 10)}
          </a>
        </div>
        <div className={styles.date}>
          {formatDate(action.timestamp, "yyyy-MM-dd H:mm")}
        </div>
        <div>
          <Tag color={color} value={action.act?.name} />
        </div>
        <div className={styles.data}>
          <RenderActionData action={action} />
        </div>
      </div>
    );
  };

  return (
    <Block title="actions">
      <Card className={styles.container}>
        <div className={styles.headerRow}>
          <div>#</div>
          <div>TrxId</div>
          <div>Date</div>
          <div>Action</div>
          <div>Data</div>
        </div>

        <div className={styles.virtuosoWrapper}>
          <Virtuoso
            data={actions}
            itemContent={renderRow}
            endReached={throttledLoadMore}
            overscan={200}
          />
        </div>
      </Card>
    </Block>
  );
};