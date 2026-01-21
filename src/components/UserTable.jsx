import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";

export default function UserTable({ showPendingOnly }) {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  
  useEffect(() => {
    const fetchAgents = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("agentprofiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase error:", error.message);
      } else {
        setAgents(data || []);
      }

      setLoading(false);
    };

    fetchAgents();
  }, []);

  // Update agent status
  const updateStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from("agentprofile")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      console.error("Update error:", error.message);
      return;
    }

    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === id ? { ...agent, status: newStatus } : agent
      )
    );
  };

  // Filtered agents
  const filteredAgents = showPendingOnly
    ? agents.filter((agent) => agent.status === "pending")
    : agents;

  // Pagination: compute safe current page
  const totalPages = Math.ceil(filteredAgents.length / rowsPerPage);
  const safeCurrentPage = currentPage > totalPages ? 1 : currentPage;

  const lastIndex = safeCurrentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentAgents = filteredAgents.slice(firstIndex, lastIndex);

  if (loading) {
    return <p style={{ padding: "30px" }}>Loading agents...</p>;
  }

  return (
    <div className="tableBox">
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Craft</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {currentAgents.length === 0 ? (
            <tr>
              <td colSpan={6} style={{ textAlign: "center" }}>
                No records found
              </td>
            </tr>
          ) : (
            currentAgents.map((agent, index) => (
              <tr key={agent.id}>
                <td>{firstIndex + index + 1}</td>
                <td>{agent.name}</td>
                <td>{agent.email}</td>
                <td>{agent.craft}</td>
                <td>
                  <button
                    className="approve"
                    disabled={agent.status !== "pending"}
                    onClick={() => updateStatus(agent.id, "approved")}
                  >
                    Approve
                  </button>

                  <button
                    className="reject"
                    disabled={agent.status !== "pending"}
                    onClick={() => updateStatus(agent.id, "rejected")}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <button
          disabled={safeCurrentPage === 1}
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
        >
          Previous
        </button>

        <span>
          Page {safeCurrentPage} of {totalPages}
        </span>

        <button
          disabled={safeCurrentPage === totalPages}
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}
