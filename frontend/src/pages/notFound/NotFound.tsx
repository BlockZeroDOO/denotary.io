import { useNavigate } from "react-router-dom";

import { makeApp } from "App";
import { ReactComponent as NotFoundImg } from '../../assets/img/notFoundImg.svg'

import styles from "./notFoundPage.module.sass";

export const NotFoundPage = makeApp(() => {
  const navigate = useNavigate()

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Ups... Page not found...</h1>
      <p className={styles.text}>go to <a className={styles.link} onClick={() => navigate('/')}>main page</a></p>
      <NotFoundImg className={styles.pic}/>
    </div>
  )
});
