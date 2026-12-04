import { Link } from "react-router-dom";
import styles from "./PostCard.module.css";

export const PostCard = ({ post }) => {
  return (
    <article className={styles.card}>
      <div className={styles.info}>
        <span>{post.author}</span>
        <span className={styles.separator}>·</span>
        <span>{post.genre}</span>
      </div>

      <h3 className={styles.title}>{post.title}</h3>

      <p className={styles.content}>
        {post.content.length > 160
          ? `${post.content.slice(0, 160)}...`
          : post.content}
      </p>

      <Link className={styles.link} to={`/posts/${post.id}`}>
        Читать <span>→</span>
      </Link>
    </article>
  );
};
