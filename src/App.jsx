import { useState, useEffect } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

import { auth } from "./firebase";
import TaskDashboard from "./TaskDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <div className="auth-screen">Loading TaskFlow...</div>;
  }

  if (user) {
    return (
      <>
        <div className="auth-user-bar">
          <span>{user.email}</span>
          <button
            onClick={() => {
              const confirmLogout = window.confirm(
                "Are you sure you want to logout?"
              );

              if (confirmLogout) {
                signOut(auth);
              }
            }}
          >
            Logout
          </button>
        </div>
        <TaskDashboard user={user} />
      </>
    );
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h1>TaskFlow 💜</h1>
        <p>{isRegister ? "Create your account" : "Welcome back!"}</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          {error && <p className="auth-error">{error}</p>}

          <button type="submit">
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        <p>
          {isRegister ? "Already have an account?" : "New to TaskFlow?"}
          <button
            className="auth-switch"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default App;