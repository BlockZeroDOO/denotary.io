import React from 'react';
import styles from './Label.module.sass';

interface LabelProps {
  imgSrc: string;
  text: string;
}

export const Label: React.FC<LabelProps> = ({
    imgSrc,
    text,
  }) => {
  return (
    <div className={styles.container}>
      <img
        className={styles.icon}
        alt="token"
        src={imgSrc}
      />
      <span className={styles.text}>
        {text}
      </span>
    </div>
  );
};