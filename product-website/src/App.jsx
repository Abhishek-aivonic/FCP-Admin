import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showPendingOnly, setShowPendingOnly] = useState(false);

  return loggedIn ? (
    <Dashboard
      onLogout={() => setLoggedIn(false)}
      showPendingOnly={showPendingOnly}
      togglePending={() => setShowPendingOnly((prev) => !prev)}
    />
  ) : (
    <Login onLogin={() => setLoggedIn(true)} />
  );
}

export default App;
