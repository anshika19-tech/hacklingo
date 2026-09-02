import { useState, useEffect } from "react";
import "./App.css";

import { auth } from "./firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";

import LoginButton from "./components/LoginButton";
import Dashboard from "./pages/Dashboard";
import Mission from "./pages/Mission";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/profile";

function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("dashboard");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!user) {
    return (
      <div className="app">
        <div className="hero">
          <h1>HACKLINGO</h1>

          <p className="tagline">
            Learn Cybersecurity Like Duolingo
          </p>

          <LoginButton />
        </div>
      </div>
    );
  }

  if (screen === "leaderboard") {
    return (
      <Leaderboard setScreen={setScreen} />
    );
  }

  if (screen === "mission") {
    return (
      <Mission setScreen={setScreen} />
    );
  }

  if (screen === "profile") {
    return (
      <Profile setScreen={setScreen} />
    );
  }

  return (
    <Dashboard setScreen={setScreen} />
  );
}

export default App;