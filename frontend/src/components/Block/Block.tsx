import { forwardRef } from "react";

import { Container } from "../Container";

import styles from "./Block.module.sass";

export type TBlockProps = TForwardProps<{
  title?: string;
  subTitle?: string | number;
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
      <Container
        ref={ref}
        className={className}
        {...props}
      >
        {
          title ? (
            <h3 className={styles.title}>{title}{subTitle ? <span
              className={styles.subtitle}>{subTitle}</span> : null}</h3>
          ) : null
        }
        {children}
      </Container>
    );
  }
);
