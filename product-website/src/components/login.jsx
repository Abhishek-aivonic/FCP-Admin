import { useState } from "react";

export default function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);

  // Login state
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Signup state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginName || !loginPassword) {
      setError("Please fill all fields");
      return;
    }
    setError("");
    onLogin();
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!fullName || !email || !signupPassword) {
      setError("Please fill all fields");
      return;
    }
    setError("");
    alert("Signup successful! Please login.");
    setIsSignup(false);
  };

  return (
    <div className="center">
      <form className="card" onSubmit={isSignup ? handleSignup : handleLogin}>
        <div className="logo">🎬</div>

        <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
        <p className="sub">
          {isSignup
            ? "Sign up to get started"
            : "Sign in to your account"}
        </p>

        {!isSignup && (
          <>
            <div className="inputBox">
              <span>👤</span>
              <input
                type="text"
                placeholder="Full Name"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
              />
            </div>

            <div className="inputBox">
              <span>🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
          </>
        )}

        {isSignup && (
          <>
            <div className="inputBox">
              <span>👤</span>
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="inputBox">
              <span>📧</span>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="inputBox">
              <span>🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />
            </div>
          </>
        )}

        {error && <p className="error">{error}</p>}

        <button className="btn">
          {isSignup ? "Sign Up" : "Sign In"}
        </button>

        <p
          style={{
            marginTop: "15px",
            fontSize: "14px",
            cursor: "pointer",
            opacity: 0.8,
          }}
          onClick={() => {
            setIsSignup(!isSignup);
            setError("");
          }}
        >
          {isSignup
            ? "Already have an account? Sign In"
            : "New user? Sign Up"}
        </p>
      </form>
    </div>
  );
}
