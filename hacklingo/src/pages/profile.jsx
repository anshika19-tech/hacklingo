import { useEffect, useState } from "react";
import { auth, db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";

function Profile({ setScreen }) {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    xp: 0,
    streak: 0,
    badges: [],
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = auth.currentUser;

        if (!user) return;

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="profile-page">

      <div className="profile-header">
        <button
          className="top-btn"
          onClick={() => setScreen("dashboard")}
        >
          ← Dashboard
        </button>
      </div>

      <div className="profile-card">

        <div className="avatar">
          👤
        </div>

        <h1>{userData.name}</h1>

        <p className="email">
          {userData.email}
        </p>

        <div className="profile-stats">

          <div className="profile-stat">
            <span>⚡ XP</span>
            <h3>{userData.xp}</h3>
          </div>

          <div className="profile-stat">
            <span>🔥 Streak</span>
            <h3>{userData.streak}</h3>
          </div>

          <div className="profile-stat">
            <span>🏆 Badges</span>
            <h3>
              {userData.badges?.length || 0}
            </h3>
          </div>

        </div>

        <button
          className="start-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;