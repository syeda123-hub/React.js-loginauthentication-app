import { useState } from "react";
import "./ScheduledPosts.css";

export default function SchedulePosts() {
  const [posts, setPosts] = useState([]);

  const addPost = () => {
    const newPost = `Scheduled Post #${posts.length + 1}`;
    setPosts([...posts, newPost]);
  };

  return (
    <div className="schedule-container">
      <h2>⏳ Scheduled Posts</h2>
      <button onClick={addPost} className="schedule-btn">+ Schedule New Post</button>
      <ul>
        {posts.map((post, index) => (
          <li key={index} className="post-item">{post}</li>
        ))}
      </ul>
    </div>
  );
}
