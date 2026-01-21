import { useEffect, useState } from "react";

export default function UserTable({ showPendingOnly }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [showPendingOnly]);


  const rowsPerPage = 10;

  // Fetch backend data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const updatedData = data.map((item) => ({
          ...item,
          status: "pending",
        }));
        setPosts(updatedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        setLoading(false);
      });
  }, []);

  const updateStatus = (id, newStatus) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, status: newStatus } : post
      )
    );
  };

  // Pagination logic
  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  // Filter logic for Pending Requests
  const filteredPosts = showPendingOnly
    ? posts.filter((post) => post.status === "pending")
    : posts;

// Pagination logic
  const currentPosts = filteredPosts.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filteredPosts.length / rowsPerPage);


  if (loading) {
    return <p style={{ padding: "30px" }}>Loading data...</p>;
  }

  return (
    <div className="tableBox">
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentPosts.map((post, index) => (
            <tr key={post.id}>
              <td>{firstIndex + index + 1}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td className={`status ${post.status}`}>
                {post.status}
              </td>
              <td>
                <button
                  className="approve"
                  disabled={post.status !== "pending"}
                  onClick={() => updateStatus(post.id, "approved")}
                >
                  Approve
                </button>

                <button
                  className="reject"
                  disabled={post.status !== "pending"}
                  onClick={() => updateStatus(post.id, "rejected")}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
