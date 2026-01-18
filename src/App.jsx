import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";
import CommentForm from "./components/CommentForm";
import CommentItem from "./components/CommentItem";
const API_URL = "https://jsonplaceholder.typicode.com/comments";

function App() {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_URL}?_limit=5`)
      .then((res) => setComments(res.data))
      .catch((err) => console.log(err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleCreate = async (name, body) => {
    try {
      const { data } = await axios.post(API_URL, { name, body });
      setComments([data, ...comments]);
    } catch (err) {
      console.log("Error adding:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setComments(comments.filter((c) => c.id !== id));
    } catch (err) {
      console.log("Error deleting:", err);
    }
  };

  return (
    <div className="container">
      <h1 style={{ textAlign: "center" }}>Comments</h1>
      <CommentForm onCreate={handleCreate} />
      {isLoading ? (
        <div className="loader"></div>
      ) : (
        <ul>
          {comments.map((c) => (
            <CommentItem key={c.id} comment={c} onDelete={handleDelete} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
