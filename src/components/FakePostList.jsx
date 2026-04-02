import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

  const fetchData = () => {
    axios.get("https://dummyjson.com/posts")
      .then(res => {
        setPosts(res.data.posts);
        setAllPosts(res.data.posts);
        setError("");
      })
      .catch(() => setError("Failed to fetch posts"));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilter = (e) => {
    const value = e.target.value;
    setSelectedUser(value);

    if (value === "") {
      setPosts(allPosts);
    } else {
      const filtered = allPosts.filter(
        post => post.userId == value
      );
      setPosts(filtered);
    }
  };

  return (
    <div>
      <h2>📝 Fake API Posts</h2>

      <button onClick={fetchData}>🔄 Refresh</button>

      {/* 🔷 Updated Dropdown */}
      <select value={selectedUser} onChange={handleFilter}>
        <option value="">All Users</option>
        <option value="1">User1</option>
        <option value="5">User5</option>
        <option value="13">User13</option>
      </select>

      {/* 🔷 Error Message */}
      {error && <p className="error">{error}</p>}

      {/* 🔷 No Data Message */}
      {posts.length === 0 ? (
        <p>No posts found for selected user</p>
      ) : (
        posts.map(post => (
          <div key={post.id} className="card">
            <h4>{post.title}</h4>
            <p>{post.body.slice(0, 100)}...</p>
          </div>
        ))
      )}
    </div>
  );
}

export default FakePostList;