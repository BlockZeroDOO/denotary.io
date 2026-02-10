import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { ReactComponent as SliderIcon0 } from "icons/sliderIcon0.svg";
import { ReactComponent as SliderIcon1 } from "icons/sliderIcon1.svg";
import { ReactComponent as SliderIcon3 } from "icons/sliderIcon3.svg";
import { ReactComponent as SliderIcon4 } from "icons/sliderIcon4.svg";

import { Card } from "components";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from "./Slider.module.sass";

const slides = [
  {
    icon: SliderIcon0,
    title: "security",
    text: "We provide the highest level of blockchain security. The keys are stored locally by the user and encrypted with a password. We have developed a decentralized bridge system that provides a high level of security.",
  },
  {
    icon: SliderIcon1,
    title: "transactions",
    text: "Carry out fast and reliable transactions on the blockchain, ensuring transparency and immutability of records.",
  },
  {
    icon: SliderIcon3,
    title: "bridges",
    text: "Use decentralized bridges to connect to other blockchains, allowing you to exchange assets and transfer them between different networks.",
  },
  {
    icon: SliderIcon4,
    title: "exchange",
    text: "Exchange your assets on a decentralized exchange securely and quickly.",
  },
];

export const Slider = () => {
  return (
    <div className={styles.slider}>
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={10}
        loopAdditionalSlides={4}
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
            <SwiperSlide key={slide.title}>
              <div className={styles.cardBorderWrap}>
                <Card className={styles.card} isCustom={true}>
                  <div className={styles.img}>
                    <Icon width={74} height={74} />
                  </div>
                  <div className={styles.cardText}>
                    <h3 className={styles.title}>{slide.title}</h3>
                    <p className={styles.text}>{slide.text}</p>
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
