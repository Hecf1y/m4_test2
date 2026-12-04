import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import { Header, PostsPage, AboutPage, NotFoundPage } from "./index";

import { Loader } from "./components/Loader/Loader";

const PostPage = lazy(() =>
  import("./pages/PostPage/PostPage").then((module) => ({
    default: module.PostPage,
  })),
);

const PostForm = lazy(() =>
  import("./pages/PostForm/PostForm").then((module) => ({
    default: module.PostForm,
  })),
);

function App() {
  return (
    <>
      <Header />

      <main>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<PostsPage />} />
            <Route path="/posts/new" element={<PostForm />} />
            <Route path="/posts/:id/edit" element={<PostForm />} />
            <Route path="/posts/:id" element={<PostPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}

export default App;
