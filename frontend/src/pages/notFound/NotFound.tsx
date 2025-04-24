import { ReactComponent as NotFoundImg } from 'img/notFoundImg.svg'

import styles from "./notFoundPage.module.sass";
import { useNavigate, useLocation } from "react-router-dom";

export const NotFoundPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const backPath = location.state?.backPath;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Ups... Page not found...</h1>
      <div className={styles.text}>
        <div className={styles.goToMainText}>
          Go to <a className={styles.link} href={'/'}>main page</a>
        </div>
      </div>

      {backPath && (
        <p className={styles.text}>
          Go&nbsp;
          <a
            className={styles.link}
            onClick={() => navigate(backPath)}
          >
            back
          </a>
        </p>
      )}

      <NotFoundImg className={styles.pic} />
    </div>
  );
};