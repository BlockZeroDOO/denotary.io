import React from "react";

import styles from "./Develop.module.sass";

import { Card } from "components/Card";

const cardsData = [
  {
    id: 1,
    title: "History API",
    description:
      "API designed to obtain complete historical data on blocks, transactions and accounts.",
    link: {
      text: "Learn History API",
      href: "https://wiki.globalforce.io/en/open-api-wiki/hyperion/hyperion-api.html",
    },
  },
  {
    id: 2,
    title: "NFT API",
    description:
      "The NFT API describes the NFT schema, collections, search parameters, and the NFT marketplace.",
    link: {
      text: "Learn NFT API",
      href: "https://wiki.globalforce.io/en/open-api-wiki/nft/nft-api.html",
    },
  },
  {
    id: 3,
    title: "StateApi",
    description:
      "Designed to obtain some statistical information on the blockchain.",
    link: {
      text: "Learn StateApi",
      href: "https://wiki.globalforce.io/en/open-api-wiki/state/state-api.html",
    },
  },
  {
    id: 4,
    title: "DEX API",
    description:
      "Designed for trading and managing decentralized exchange pools.",
    link: {
      text: "Learn DEX API",
      href: "https://wiki.globalforce.io/en/open-api-wiki/smart-contract/dex.html",
    },
  },
  // {
  //   id: 5,
  //   title: "Bridges API",
  //   description:
  //     "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
  //   link: {
  //     text: "Learn Bridges API",
  //     href: "",
  //   },
  // },
  {
    id: 6,
    title: "Smart contracts examples",
    description:
      "Basic examples of smart contracts in the GlobalForce blockchain.",
    link: {
      text: "Learn Smart contracts examples",
      href: "https://wiki.globalforce.io/en/open-api-wiki/examples/index.html",
    },
  },
  // {
  //   id: 7,
  //   title: "Apps examples",
  //   description:
  //     "GlobalForce is an open-source blockchain ecosystem that provides developers with a business platform to build high-performance blockchain applications.",
  //   link: {
  //     text: "Learn Apps examples",
  //     href: "",
  //   },
  // },
  {
    id: 8,
    title: "Hold API",
    description:
      "Designed to use and manage system stake DAPPs and smart contracts.",
    link: {
      text: "Learn Hold API",
      href: "https://wiki.globalforce.io/en/open-api-wiki/smart-contract/hold.html",
    },
  },
  {
    id: 9,
    title: "Price API",
    description:
      "Designed for use by smart contracts and DAPPs of the system oracle.",
    link: {
      text: "Learn Price API",
      href: "https://wiki.globalforce.io/en/open-api-wiki/smart-contract/price.html",
    },
  },
  {
    id: 10,
    title: "KYC API",
    description:
      "Designed to allow smart contracts and DAPPs to verify a user's KYC status for regulatory compliance.",
    link: {
      text: "Learn KYC API",
      href: "https://wiki.globalforce.io/en/open-api-wiki/smart-contract/kyc.html",
    },
  },
  {
    id: 11,
    title: "Asset API",
    description:
      "Designed for onchain storage of Base64 encoded images.",
    link: {
      text: "Learn Asset API",
      href: "https://wiki.globalforce.io/en/open-api-wiki/smart-contract/asset.html",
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
            <a
              href={link.href}
              className={styles.cardLink}
              target="_blank"
              rel="noreferrer noopener"
            >
              {link.text}
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
};
