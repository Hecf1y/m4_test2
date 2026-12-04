import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>
          My Blog
        </NavLink>

        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Главная
          </NavLink>

          <NavLink
            to="/posts/new"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Добавить пост
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            О нас
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
