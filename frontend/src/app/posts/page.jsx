"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api.services";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchPosts = async () => {
    setLoading(true);

    const response = await api("/api/admin/find", "GET", null, token);

    setLoading(false);

    if (response.error) {
      setErrorMsg("Failed to load posts");
      return;
    }

    setPosts(response.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    const response = await api(`/api/admin/remove/${id}`, "DELETE", null, token);

    if (response.error) {
      alert("Delete failed");
      return;
    }

    alert("Post deleted");
    fetchPosts();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">All Posts</h1>

      {loading && <p>Loading posts...</p>}
      {errorMsg && <p className="text-red-500">{errorMsg}</p>}

      <div className="grid gap-4">
        {posts.map((post) => (
          <div key={post._id} className="p-4 border rounded-lg shadow bg-white">
            <h2 className="font-bold text-lg">{post.title}</h2>
            <p className="text-gray-700">{post.description}</p>

            <div className="flex gap-3 mt-3">
              {/* UPDATE BUTTON */}
              <a
                href={`/posts/update/${post._id}`}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Edit
              </a>

              {/* DELETE BUTTON */}
              <button
                onClick={() => handleDelete(post._id)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
