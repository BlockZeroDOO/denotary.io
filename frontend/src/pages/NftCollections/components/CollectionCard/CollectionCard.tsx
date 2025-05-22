import styles from "./CollectionCard.module.sass";
import { forwardRef } from "react";

export type TCardProps = TForwardProps<{
  title: string,
  volume: number,
  imageUrl: string,
  onTitleClick?: (e: any) => void
}, 'div'>;

export const CollectionCard = forwardRef<HTMLDivElement, TCardProps>(
  (
    {
      title,
      volume,
      imageUrl,
      onTitleClick
    },
    ref
  ) => {

  return (
      <div
        ref={ref}
        className={styles.card}
        style={{
          background: `linear-gradient(180deg, rgba(0, 0, 0, 0) 45.81%, rgba(0, 0, 0, 0.7) 100%), url("data:image/png;base64,${imageUrl}")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
      }}
      >
        <div
          className={styles.title}
          onClick={onTitleClick}
        >
          {title}
        </div>

        <div className={styles.volume}>
          Volume: <span style={{ fontWeight: 700 }}>{volume}</span>
        </div>
      </div>
  )
})