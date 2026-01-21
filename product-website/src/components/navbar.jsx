export default function Navbar({ onLogout, togglePending }) {
  return (
    <nav className="nav">
      <h3>🎬 FilmCast Pro</h3>

      <div style={{ display: "flex", gap: "10px" }}>
        <button className="pending" onClick={togglePending}>
          Pending Requests
        </button>

        <button className="logout" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
