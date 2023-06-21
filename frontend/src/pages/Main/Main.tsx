import React from "react";

import { About, Wallet } from "./components";

import { makeApp } from "../../App";
import CoverImg from "../../assets/img/coverImg.svg";
import GearImg from "../../assets/img/gearImg.svg";

import styles from "./Main.module.sass";
import { Exchange } from "./components/Exchange";

export const MainPage = makeApp(
  () => {

    return (
      <div>
        <div className={styles.cover}>
          <img src={CoverImg}/>
        </div>

        <div className={styles.content}>
          <About/>
          <Wallet/>
          <div style={{ margin: '0 auto' }}>
            <img src={GearImg}/>
          </div>
          <Exchange/>
        </div>
      </div>
    );
  }
);
