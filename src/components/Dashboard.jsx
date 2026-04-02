import React, { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard() {
  const [page, setPage] = useState("");

  return (
    <div className="container">
      <h1>📰 News Portal Dashboard</h1>

      {/* 🔷 Centered Buttons */}
      <div className="button-group">
        <button onClick={() => setPage("local")}>Local Users</button>
        <button onClick={() => setPage("api")}>Users API</button>
        <button onClick={() => setPage("posts")}>Posts</button>
      </div>

      {/* 🔷 Content Section */}
      <div className="content">
        {page === "local" && <LocalUserList />}
        {page === "api" && <UserList />}
        {page === "posts" && <FakePostList />}
      </div>
    </div>
  );
}

export default Dashboard;