import { useEffect, useState } from "react";
import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

const TAGS = ["Новости", "IT и код", "Мысли", "Дизайн"];

function Home() {
  const { posts, setPosts } = usePosts();
  const { userName } = useUser();

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [selectedTag, setSelectedTag] = useState("Новости");
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all | saved | mine
  const [toast, setToast] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 320);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2800);
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) {
      triggerToast("Заполните заголовок и текст поста");
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
    }) + " в " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      text: text.trim(),
      author: userName || "Вы",
      tag: selectedTag,
      createdAt: formattedDate,
    };

    setPosts([newPost, ...posts]);
    setTitle("");
    setText("");
    triggerToast("Публикация добавлена в ленту!");
  };

  const handleDeletePost = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
    triggerToast("Публикация удалена");
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.text?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author?.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filter === "mine") {
      return post.author === userName;
    }
    if (filter === "saved") {
      const saved = localStorage.getItem(`post-actions-${post.id}`);
      return saved ? JSON.parse(saved).bookmarked : false;
    }
    return true;
  });

  return (
    <section className="home-feed-section">
      <div className="feed-header-bar">
        <div>
          <h1>Главная</h1>
          <p className="feed-subtitle">Делитесь идеями и следите за обновлениями</p>
        </div>
        <span className="feed-counter">{posts.length} публ.</span>
      </div>

      {/* БЫСТРОЕ СОЗДАНИЕ ПОСТА */}
      <form className="quick-composer" onSubmit={handleCreatePost}>
        <div className="composer-top">
          <span className="composer-avatar">{(userName || "U").charAt(0).toUpperCase()}</span>
          <input
            type="text"
            placeholder="Заголовок новой записи..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <textarea
          placeholder={`Что нового, ${userName || "друг"}?`}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="composer-bottom">
          <div className="tag-selector">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`tag-chip ${selectedTag === tag ? "is-selected" : ""}`}
                onClick={() => setSelectedTag(tag)}
              >
                #{tag}
              </button>
            ))}
          </div>

          <button type="submit" className="publish-btn">
            Опубликовать
          </button>
        </div>
      </form>

      {/* ПОИСК И ФИЛЬТРЫ */}
      <div className="feed-controls">
        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Поиск по постам и авторам..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          <button
            type="button"
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            Все
          </button>
          <button
            type="button"
            className={filter === "saved" ? "active" : ""}
            onClick={() => setFilter("saved")}
          >
            Закладки
          </button>
          <button
            type="button"
            className={filter === "mine" ? "active" : ""}
            onClick={() => setFilter("mine")}
          >
            Мои
          </button>
        </div>
      </div>

      {/* ЛЕНТА */}
      <div className="feed">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Post
              key={post.id}
              id={post.id}
              author={post.author}
              title={post.title}
              text={post.text}
              tag={post.tag}
              createdAt={post.createdAt}
              onDelete={post.author === userName ? handleDeletePost : undefined}
            />
          ))
        ) : (
          <div className="empty-feed-card">
            <div className="empty-icon">✦</div>
            <h3>Публикаций не найдено</h3>
            <p>Напишите первый пост выше или измените параметры фильтрации.</p>
          </div>
        )}
      </div>

      {/* ВСПЛЫВАЮЩЕЕ УВЕДОМЛЕНИЕ */}
      {toast && <div className="toast-banner">{toast}</div>}

      {/* КНОПКА НАВЕРХ */}
      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title="Наверх"
        >
          ↑
        </button>
      )}
    </section>
  );
}

export default Home;
