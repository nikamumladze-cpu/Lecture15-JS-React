const CommentItem = ({ comment, onDelete }) => {
  return (
    <li className="comment-card">
      <h4>{comment.name}</h4>
      <p>{comment.body}</p>
      <button className="delete-btn" onClick={() => onDelete(comment.id)}>
        Delete
      </button>
    </li>
  );
};

export default CommentItem;
