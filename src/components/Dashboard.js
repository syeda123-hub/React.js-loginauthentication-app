import { useState } from "react";
import "./Dashboard.css"; // ✅ Correct if Dashboard.css is in the same folder

import Upload from "../components/Upload";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import "./Dashboard.css";

const data = [
  { year: "2020", likes: 12, shares: 5, views: 30 },
  { year: "2021", likes: 20, shares: 12, views: 45 },
  { year: "2022", likes: 35, shares: 20, views: 80 },
  { year: "2023", likes: 50, shares: 30, views: 110 },
];

export default function Dashboard() {
  const [posts, setPosts] = useState([]);

  const handlePostUpload = (newPost) => {
    setPosts([...posts, newPost]);
  };

  return (
    <div className="dashboard-container">
      <h2>📊 Reports & Analytics</h2>

      {/* Upload Section */}
      <Upload onPostUpload={handlePostUpload} />

      {/* Analytics Section */}
      <div className="analytics-section">
        <h3>📈 Engagement Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="likes" stroke="#ff4757" name="Likes ❤️" />
            <Line type="monotone" dataKey="shares" stroke="#1e90ff" name="Shares 🔄" />
            <Line type="monotone" dataKey="views" stroke="#ffc107" name="Views 👀" />
          </LineChart>
        </ResponsiveContainer>

        <h3>📊 Views Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="views" fill="#ffc107" name="Views 👀" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Scheduled Posts Section */}
      <div className="schedule-section">
        <h3>⏳ Scheduled & Uploaded Posts</h3>
        <ul>
          {posts.map((post, index) => (
            <li key={index} className="post-item">
              <p>📝 {post.description}</p>
              <img src={post.imageUrl} alt="Uploaded post" className="uploaded-image" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
