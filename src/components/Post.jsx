import Actions from "./Actions";

function Post({ author, title, text, tag, createdAt, onDelete, id }) {
  const initial = (author || "U").charAt(0).toUpperCase();

  return (
    <article className="post">
      <div className="post-top-meta">
        <div className="post-author-badge">
          <span className="post-mini-avatar">{initial}</span>
          <div>
            <span className="post-author-name">{author || "Автор"}</span>
            {createdAt && <span className="post-date">{createdAt}</span>}
          </div>
        </div>

        {tag && <span className="post-tag">#{tag}</span>}
      </div>

      <h2>{title}</h2>
      <p className="post-text">{text}</p>

      <Actions postId={id} />

      {onDelete && (
        <button className="delete-button" onClick={() => onDelete(id)}>
          Удалить
        </button>
      )}
    </article>
  );
}

export default Post;
