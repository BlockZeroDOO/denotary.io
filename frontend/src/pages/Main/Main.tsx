import React from "react";

import { About } from "./components";

import { makeApp } from "../../App";
import { ReactComponent as CoverImg } from "../../assets/img/coverImg.svg";

export const MainPage = makeApp(
  () => {

    return (
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '60px'
        }}>
          <CoverImg/>
        </div>

        <About/>
      </div>
    );
  }
);
