import { forwardRef } from "react";

import { clsx } from "library/clsx";
import { Container } from "../Container";

import styles from "./Block.module.sass";

export type TBlockProps = TForwardProps<{
  title?: string;
  subTitle?: string;
}, 'div'>;

export const Block = forwardRef<HTMLDivElement, TBlockProps>(
  (
    {
      title,
      subTitle,
      className,
      children,
      ...props
    },
    ref
  ) => {

    return (
      <>
        <Container
          ref={ref}
          className={clsx(styles.block, className)}
          {...props}
        >
          {
            title ? (
              <h3 className={styles.title}>{title}{subTitle ? <>{`: `}<span>{subTitle}</span></> : null}</h3>
            ) : null
          }
          {children}
        </Container>
      </>
    );
  }
);
