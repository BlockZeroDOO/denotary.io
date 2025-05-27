import React from "react";
import { Spin } from "antd";
import classNames from "classnames";
import styles from "./Loader.module.sass";
import { ReactComponent as RevolverIcon } from "icons/revolv.svg"

type LoaderProps = {
  icon?: React.ReactNode;
  size?: number;
  overlayColor?: string;
  className?: string;
  fullScreen?: boolean;
  indicator?: boolean;
};

export const Loader: React.FC<LoaderProps> = ({
    icon,
    size = 50,
    overlayColor = "transparent",
    className,
    fullScreen = false,
    indicator = false
  }) => {
  return (
    <div
      className={classNames(styles.loaderOverlay, className, {
        [styles.fullScreen]: fullScreen,
      })}
      style={{ backgroundColor: overlayColor }}
    >
      <Spin
        className={styles.spinDot}
        size="large"
        indicator={
          indicator
            ?
          <span
            className={styles.spinner}
            style={{ width: size, height: size }}
          >
            {icon ? icon : <RevolverIcon width={size} height={size} />}
          </span>
            :
            undefined
        }
        spinning
      />
    </div>
  );
};
