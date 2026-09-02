import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

function Leaderboard({ setScreen }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const snapshot = await getDocs(
          collection(db, "users")
        );

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        data.sort((a, b) => b.xp - a.xp);

        setUsers(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <div className="dashboard">
      <h1>🏆 Leaderboard</h1>

      {users.map((user, index) => (
        <div
          key={user.id}
          className="card"
          style={{ margin: "10px auto", maxWidth: "500px" }}
        >
          <h2>
            #{index + 1} {user.name}
          </h2>

          <p>⚡ {user.xp || 0} XP</p>
        </div>
      ))}

      <button
        className="start-btn"
        onClick={() => setScreen("dashboard")}
      >
        BACK
      </button>
    </div>
  );
}

export default Leaderboard;