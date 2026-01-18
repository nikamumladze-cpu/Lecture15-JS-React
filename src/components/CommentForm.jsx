import { useState } from "react";

const CommentForm = ({ onCreate }) => {
  const [name, setName] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !body) return alert("შეავსეთ ველები!");
    onCreate(name, body);
    setName("");
    setBody("");
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Comment"
      />
      <button type="submit">Create Comment</button>
    </form>
  );
};

export default CommentForm;
