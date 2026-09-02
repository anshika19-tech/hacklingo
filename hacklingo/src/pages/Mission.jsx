import { useState } from "react";
import missions from "../data/missions";

import { auth, db } from "../firebase/firebase";

import {
  doc,
  updateDoc,
  increment,
  arrayUnion,
  getDoc,
} from "firebase/firestore";

function Mission() {
  const [currentMission, setCurrentMission] = useState(0);
  const [result, setResult] = useState("");
  const [completed, setCompleted] = useState(false);

  const mission = missions[currentMission];

  const checkAnswer = async (selectedIndex) => {
    if (completed) {
      setResult("✅ Mission already completed");
      return;
    }

    const selectedLetter = ["A", "B", "C", "D"][selectedIndex];

    if (selectedLetter === mission.correct) {
      try {
        const user = auth.currentUser;

        if (!user) {
          setResult("❌ User not logged in");
          return;
        }

        const userRef = doc(db, "users", user.uid);

        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
          setResult("❌ User data not found");
          return;
        }

        const userData = userSnap.data();

        await updateDoc(userRef, {
          xp: increment(mission.xp),
          completedMissions: arrayUnion(mission.id),
        });

        const newXP = (userData.xp || 0) + mission.xp;

        if (
          newXP >= 50 &&
          !userData.badges?.includes("First Hacker")
        ) {
          await updateDoc(userRef, {
            badges: arrayUnion("First Hacker"),
          });

          setResult(
            `🎉 Correct! +${mission.xp} XP Saved!\n🏅 Badge Unlocked: First Hacker`
          );
        } else {
          setResult(
            `🎉 Correct! +${mission.xp} XP Saved!`
          );
        }

        setCompleted(true);
      } catch (error) {
        console.error(error);
        setResult("❌ Error saving XP");
      }
    } else {
      setResult("❌ Wrong Answer");
    }
  };

  const nextMission = () => {
    if (currentMission < missions.length - 1) {
      setCurrentMission(currentMission + 1);
      setResult("");
      setCompleted(false);
    }
  };

  return (
    <div className="dashboard">
      <h1>🎯 {mission.title}</h1>

      <h2>{mission.question}</h2>

      <div className="mission-card">
        {mission.options.map((option, index) => (
          <button
            key={index}
            onClick={() => checkAnswer(index)}
          >
            {String.fromCharCode(65 + index)}. {option}
          </button>
        ))}
      </div>

      {result && (
        <>
          <h2 className="result">{result}</h2>

          {currentMission < missions.length - 1 && (
            <button
              className="start-btn"
              onClick={nextMission}
            >
              NEXT MISSION →
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default Mission;