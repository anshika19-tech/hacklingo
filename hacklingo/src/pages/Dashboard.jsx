import missions from "../data/missions";
import { useEffect, useState } from "react";
import { auth, db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";

function Dashboard({ setScreen }) {
  const [userData, setUserData] = useState({
    name: "Loading...",
    xp: 0,
    streak: 0,
    completedMissions: [],
    badges: [],
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;

        if (!user) return;

        const docSnap = await getDoc(
          doc(db, "users", user.uid)
        );

        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchUserData();
  }, []);

  const level =
    userData.xp >= 1000
      ? 5
      : userData.xp >= 500
      ? 4
      : userData.xp >= 250
      ? 3
      : userData.xp >= 100
      ? 2
      : 1;

  const nextMission = missions.find(
    (mission) =>
      !userData.completedMissions?.includes(
        mission.id
      )
  );

  return (
    <div className="dashboard">

      {/* HEADER */}

      <div className="hero-section">

  <div className="hero-left">
    <h1>Hacklingo</h1>

    <p>
      Cybersecurity Learning Platform
    </p>
  </div>

  <div className="top-actions">

    <button
      className="top-btn"
      onClick={() => setScreen("leaderboard")}
    >
      🏆 Leaderboard
    </button>

    <button
      className="top-btn"
      onClick={() => setScreen("profile")}
    >
      👤 Profile
    </button>

  </div>

</div>

      {/* STATS */}

      <div className="stats">

        <div className="card">
          <h3>⭐ Level</h3>
          <p>{level}</p>
        </div>

        <div className="card">
          <h3>⚡ XP</h3>
          <p>{userData.xp}</p>
        </div>

        <div className="card">
          <h3>🔥 Streak</h3>
          <p>{userData.streak}</p>
        </div>

        <div className="card">
          <h3>✅ Completed</h3>
          <p>
            {userData.completedMissions?.length ||
              0}
          </p>
        </div>

      </div>

      {/* PROGRESS */}

      <div className="progress-section">

        <h3>Level Progress</h3>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${Math.min(
                (userData.xp / 250) * 100,
                100
              )}%`,
            }}
          />

        </div>

        <p>{userData.xp} / 250 XP</p>

      </div>

      {/* MAIN GRID */}

      <div className="dashboard-grid">

        <div className="mission-panel">

          <h2>🎯 Current Mission</h2>

          <div className="mission-highlight">
            {nextMission
              ? nextMission.title
              : "🎉 All Missions Completed"}
          </div>

          <button
            className="start-btn"
            onClick={() =>
              setScreen("mission")
            }
          >
            Continue Learning →
          </button>

        </div>

        <div className="achievement-panel">

          <h2>🏅 Achievements</h2>

          {userData.badges?.length > 0 ? (
            userData.badges.map(
              (badge, index) => (
                <span
                  key={index}
                  className="badge"
                >
                  {badge}
                </span>
              )
            )
          ) : (
            <p>No badges unlocked yet</p>
          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;