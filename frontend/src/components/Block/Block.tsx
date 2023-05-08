import { Container, TContainerProps } from "components/Container";
import { clsx } from "library/clsx";
import { forwardRef } from "react";

import styles from "./Block.module.sass";

export type TBlockProps = TForwardProps<{
  title?: string;
}, 'div'>;

export const Block = forwardRef<HTMLDivElement, TBlockProps>(
  (
    {
      title,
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
              <h3 className={styles.title}>{title}</h3>
            ) : (
              null
            )
          }
          {children}
        </Container>
      </>
    );
  }
);