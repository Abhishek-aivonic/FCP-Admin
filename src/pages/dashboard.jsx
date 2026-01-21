import Navbar from "../components/Navbar";
import UserTable from "../components/UserTable";

export default function Dashboard({
  onLogout,
  showPendingOnly,
  togglePending,
}) {
  return (
    <>
      <Navbar onLogout={onLogout} togglePending={togglePending} />
      <UserTable showPendingOnly={showPendingOnly} />
    </>
  );
}
