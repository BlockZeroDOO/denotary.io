import React from "react";

import styles from "./Develop.module.sass";

import { Card } from "components/Card";

const cardsData = [
  {
    id: 1,
    title: "History API",
    description:
      "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
    link: {
      text: "Learn History API",
      href: "",
    },
  },
  {
    id: 2,
    title: "NFT API",
    description:
      "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
    link: {
      text: "Learn NFT API",
      href: "",
    },
  },
  {
    id: 3,
    title: "StateApi",
    description:
      "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
    link: {
      text: "Learn StateApi",
      href: "",
    },
  },
  {
    id: 4,
    title: "DEX API",
    description:
      "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
    link: {
      text: "Learn DEX API",
      href: "",
    },
  },
  {
    id: 5,
    title: "Bridges API",
    description:
      "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
    link: {
      text: "Learn Bridges API",
      href: "",
    },
  },
  {
    id: 6,
    title: "Smart contracts examples",
    description:
      "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
    link: {
      text: "Learn Smart contracts examples",
      href: "",
    },
  },
  {
    id: 7,
    title: "Apps examples",
    description:
      "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
    link: {
      text: "Learn Apps examples",
      href: "",
    },
  },
];

export const Develop = () => {
  return (
    <div className={styles.container}>
      <h3 className={styles.sectionName}>Develop</h3>
      <div className={styles.cards}>
        {cardsData.map(({ id, title, description, link }) => (
          <Card key={id} className={styles.card}>
            <div className={styles.topBlock}>
              <div className={styles.cardTitle}>{title}</div>
              <div className={styles.cardDescription}>{description}</div>
            </div>
            <a href={link.href} className={styles.cardLink}>
              {link.text}
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
};
