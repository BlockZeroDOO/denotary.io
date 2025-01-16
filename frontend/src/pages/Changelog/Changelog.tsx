import { getChangelog } from "api";
import { useInfiniteScroll } from "hooks";

import styles from "./Changelog.module.sass";

export const ChangelogPage = () => {
  const { items } = useInfiniteScroll(getChangelog);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>CHANGELOG WALLET</h1>
      <h2 className={styles.subtitle}>Version history</h2>

      <div className={styles.items}>
        {items.map((item) =>
          <div className={styles.item} key={item.version}>
            <div className={styles.itemHeader}>
              <p className={styles.version}>{item.version}</p>
              <p className={styles.date}>{item.updateCreatedAt}</p>
            </div>

            <div className={styles.list}>
              {item.description.split('\n').map((listItem, index) =>
                <div className={styles.listItem} key={index}>
                  <div className={styles.listItemIcon}/>
                  <p className={styles.listItemText}>{listItem}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
