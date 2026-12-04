import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export const NotFoundPage = () => {
  return (
    <main className={styles.container}>
      <h1 className={styles.code}>404</h1>

      <h2 className={styles.title}>Страница не найдена</h2>

      <p className={styles.description}>
        Возможно, страница была удалена или адрес указан неверно.
      </p>

      <Link to="/" className={styles.link}>
        Вернуться на главную
      </Link>
    </main>
  );
};
