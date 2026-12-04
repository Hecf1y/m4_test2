import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../services/api";
import { PostCard, Loader } from "../../index";
import styles from "./PostsPage.module.css";

export const PostsPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get("/posts");
        setPosts(response.data);
      } catch (error) {
        setError(error.message);
        toast.error("Не удалось загрузить посты");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter((post) => {
    const text = `${post.title} ${post.author} ${post.genre} ${post.content}`;

    return text.toLowerCase().includes(search.toLowerCase());
  });

  const handleSearch = (event) => {
    const value = event.target.value;

    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return <p>Ошибка загрузки постов</p>;
  }

  return (
    <div className={styles.container}>
      <section className={styles.intro}>
        <h1 className={styles.title}>Идеи заслуживают быть прочитанными.</h1>

        <p className={styles.subtitle}>
          Мысли, наблюдения и истории в одном месте.
        </p>

        <input
          className={styles.search}
          type="text"
          placeholder="Поиск публикаций..."
          value={search}
          onChange={handleSearch}
        />
      </section>

      <section>
        <h2 className={styles.sectionTitle}>Последние публикации</h2>

        <div className={styles.list}>
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <p className={styles.empty}>Публикации не найдены.</p>
          )}
        </div>
      </section>
    </div>
  );
};
