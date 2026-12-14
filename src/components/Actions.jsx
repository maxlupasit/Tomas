import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";

function Actions({ postId }) {
  const { userName } = useUser();
  const storageKey = `post-actions-${postId ?? "default"}`;

  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        liked: Boolean(parsed.liked),
        reposted: Boolean(parsed.reposted),
        bookmarked: Boolean(parsed.bookmarked),
        comments: Array.isArray(parsed.comments) ? parsed.comments : [],
      };
    }
    return { liked: false, reposted: false, bookmarked: false, comments: [] };
  });

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, storageKey]);

  const toggleField = (field) => {
    setState((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: userName || "Гость",
      text: commentText.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setState((prev) => ({
      ...prev,
      comments: [...prev.comments, newComment],
    }));
    setCommentText("");
  };

  return (
    <div className="post-footer-interact">
      <div className="actions">
        <button
          type="button"
          className={`action-btn action-like ${state.liked ? "is-active" : ""}`}
          onClick={() => toggleField("liked")}
          aria-pressed={state.liked}
          title={state.liked ? "Убрать лайк" : "Нравится"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={state.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>{state.liked ? 1 : 0}</span>
        </button>

        <button
          type="button"
          className={`action-btn action-comment ${showComments ? "is-open" : ""}`}
          onClick={() => setShowComments((prev) => !prev)}
          title="Комментарии"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>{state.comments.length}</span>
        </button>

        <button
          type="button"
          className={`action-btn action-repost ${state.reposted ? "is-active" : ""}`}
          onClick={() => toggleField("reposted")}
          aria-pressed={state.reposted}
          title={state.reposted ? "Отменить репост" : "Поделиться"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
          <span>{state.reposted ? 1 : 0}</span>
        </button>

        <button
          type="button"
          className={`action-btn action-bookmark ${state.bookmarked ? "is-active" : ""}`}
          onClick={() => toggleField("bookmarked")}
          aria-pressed={state.bookmarked}
          title={state.bookmarked ? "Убрать из закладок" : "В закладки"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={state.bookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      {showComments && (
        <div className="comments-box">
          {state.comments.length > 0 ? (
            <ul className="comments-list">
              {state.comments.map((c) => (
                <li key={c.id} className="comment-item">
                  <div className="comment-header">
                    <strong>{c.author}</strong>
                    <span>{c.time}</span>
                  </div>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="comments-empty">Комментариев пока нет. Будьте первым!</p>
          )}

          <form className="comment-form" onSubmit={handleAddComment}>
            <input
              type="text"
              placeholder="Написать комментарий..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit">Отправить</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Actions;
