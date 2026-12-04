import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../services/api";
import { Loader } from "../../components/Loader/Loader";
import styles from "./PostPage.module.css";

export const PostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`/posts/${id}`);
        setPost(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    try {
      await api.delete(`/posts/${id}`);
      toast.success("Пост удалён");
      navigate("/");
    } catch  {
      toast.error("Не удалось удалить пост");
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return <p className={styles.container}>Не удалось загрузить публикацию.</p>;
  }

  return (
    <article className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>{post.title}</h1>

        <div className={styles.info}>
          <span>{post.author}</span>
          <span className={styles.separator}>·</span>
          <span>{post.genre}</span>
        </div>
      </header>

      <div className={styles.content}>{post.content}</div>

      <div className={styles.actions}>
        <button
          className={`${styles.button} ${styles.secondary}`}
          onClick={() => navigate(-1)}
        >
          Назад
        </button>

        <button
          className={styles.button}
          onClick={() => navigate(`/posts/${id}/edit`)}
        >
          Редактировать
        </button>

        <button
          className={`${styles.button} ${styles.danger}`}
          onClick={handleDelete}
        >
          Удалить
        </button>
      </div>
    </article>
  );
};
