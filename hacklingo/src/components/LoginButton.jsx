import { auth, db } from "../firebase/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

function LoginButton() {
  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();

      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      const userRef = doc(db, "users", user.uid);

      const userSnap = await getDoc(userRef);

      let streak = 1;
      let lastLoginDate = new Date().toISOString().split("T")[0];

      if (userSnap.exists()) {
        const data = userSnap.data();

        const previousDate = data.lastLoginDate;

        if (previousDate) {
          const today = new Date();
          const lastDate = new Date(previousDate);

          const diffDays = Math.floor(
            (today - lastDate) / (1000 * 60 * 60 * 24)
          );

          if (diffDays === 1) {
            streak = (data.streak || 0) + 1;
          } else if (diffDays === 0) {
            streak = data.streak || 1;
          } else {
            streak = 1;
          }
        }
      }

      await setDoc(
        userRef,
        {
          name: user.displayName,
          email: user.email,
          photoURL: user.photoURL,

          xp: userSnap.exists()
            ? userSnap.data().xp || 0
            : 0,

          level: userSnap.exists()
            ? userSnap.data().level || 1
            : 1,

          badges: userSnap.exists()
            ? userSnap.data().badges || []
            : [],

          completedMissions: userSnap.exists()
            ? userSnap.data().completedMissions || []
            : [],

          streak,
          lastLoginDate,

          createdAt:
            userSnap.exists()
              ? userSnap.data().createdAt
              : new Date().toISOString(),
        },
        { merge: true }
      );

      alert(
        `Welcome ${user.displayName} 🔥 Streak: ${streak} day(s)`
      );
    } catch (error) {
      console.error("Firebase Error:", error);
      alert(error.message);
    }
  };

  return (
    <button className="start-btn" onClick={handleLogin}>
      SIGN IN WITH GOOGLE
    </button>
  );
}

export default LoginButton;