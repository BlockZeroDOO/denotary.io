import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import { Card } from "components";
import { ReactComponent as CardIcon01 } from "icons/cardIcon01.svg";
import { ReactComponent as CardIcon02 } from "icons/cardIcon02.svg";
import { ReactComponent as CardIcon03 } from "icons/cardIcon03.svg";
import { ReactComponent as CardIcon04 } from "icons/cardIcon04.svg";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./Slider.module.sass";

const slides = [
  {
    icon: CardIcon01,
    num: "01",
    title: "Unified standard for internetwork operations",
    text: "Provides a unified and standardized approach to performing transactions between different blockchains, simplifying interaction and integration",
  },
  {
    icon: CardIcon02,
    num: "02",
    title: "Reliability",
    text: "Bridges provide a reliable and secure transfer of transactions between blockchains, ensuring the integrity and confidentiality of information.",
  },
  {
    icon: CardIcon03,
    num: "03",
    title: "High speed of operations",
    text: "Cross-chain bridges provide fast processing and transfer of transactions between blockchains, which allows for efficiency and scalability",
  },
  {
    icon: CardIcon04,
    num: "04",
    title: "Security",
    text: "Cross-chain bridges have a high level of protection and ensure the security of transactions and the transfer of assets between different blockchains",
  },
];

export const Slider = () => {
  return (
    <div className={styles.container}>
      <Swiper
        modules={[Pagination]}
        spaceBetween={10}
        grabCursor={true}
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
          1400: { slidesPerView: 4 },
        }}
        className={styles.swiper}
      >
        {slides.map((slide) => {
          const Icon = slide.icon;
          return (
            <SwiperSlide key={slide.num}>
              <div className={styles.cardBorderWrap}>
                <Card isCustom={true} className={styles.card}>
                  <div className={styles.textBlock}>
                    <h3 className={styles.cardTitle}>{slide.title}</h3>
                    <p className={styles.cardText}>{slide.text}</p>
                  </div>
                  <div className={styles.picBox}>
                    <div className={styles.num}>{slide.num}</div>
                    <Icon />
                  </div>
                </Card>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};
