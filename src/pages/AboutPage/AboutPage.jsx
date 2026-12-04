import styles from "./AboutPage.module.css";

export const AboutPage = () => {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>О нашем блоге</h1>

      <p className={styles.description}>
        Это пространство для идей, мыслей и историй. Здесь каждый может
        поделиться своим взглядом на мир, рассказать о технологиях, жизни и
        всём, что его вдохновляет.
      </p>
    </main>
  );
};
