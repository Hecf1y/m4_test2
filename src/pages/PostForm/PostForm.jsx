import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";

import api from "../../services/api";
import { Loader } from "../../components/Loader/Loader";
import styles from "./PostForm.module.css";

const schema = yup.object({
  title: yup
    .string()
    .min(3, "Минимум 3 символа")
    .max(100, "Максимум 100 символов")
    .required("Введите заголовок"),
  author: yup
    .string()
    .min(2, "Минимум 2 символа")
    .max(50, "Максимум 50 символов")
    .required("Введите автора"),
  genre: yup
    .string()
    .oneOf(["tech", "life", "other"], "Выберите жанр")
    .required("Выберите жанр"),
  content: yup
    .string()
    .min(20, "Минимум 20 символов")
    .required("Введите содержание"),
});

export const PostForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(Boolean(id));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      content: "",
    },
  });

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/posts/${id}`);
        reset(response.data);
      } catch {
        toast.error("Не удалось загрузить пост");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, reset, navigate]);

  const onSubmit = async (data) => {
    try {
      if (id) {
        await api.put(`/posts/${id}`, data);
      } else {
        await api.post("/posts", data);
      }

      toast.success("Пост сохранён");
      navigate("/");
    } catch {
      toast.error("Не удалось сохранить");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        {id ? "Редактирование публикации" : "Новая публикация"}
      </h1>

      <p className={styles.subtitle}>
        {id
          ? "Внесите необходимые изменения."
          : "Поделитесь своими мыслями и идеями."}
      </p>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="title">
            Заголовок
          </label>
          <input
            className={styles.input}
            id="title"
            type="text"
            {...register("title")}
          />
          {errors.title && (
            <p className={styles.error}>{errors.title.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="author">
            Автор
          </label>
          <input
            className={styles.input}
            id="author"
            type="text"
            {...register("author")}
          />
          {errors.author && (
            <p className={styles.error}>{errors.author.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="genre">
            Жанр
          </label>
          <select className={styles.select} id="genre" {...register("genre")}>
            <option value="">Выберите жанр</option>
            <option value="tech">Технологии</option>
            <option value="life">Жизнь</option>
            <option value="other">Другое</option>
          </select>
          {errors.genre && (
            <p className={styles.error}>{errors.genre.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="content">
            Содержание
          </label>
          <textarea
            className={styles.textarea}
            id="content"
            {...register("content")}
          />
          {errors.content && (
            <p className={styles.error}>{errors.content.message}</p>
          )}
        </div>

        <button className={styles.submit} type="submit">
          Сохранить
        </button>
      </form>
    </div>
  );
};
