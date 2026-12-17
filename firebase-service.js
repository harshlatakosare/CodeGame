import {
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

import { db } from "./firebase-configuration.js";


// ===============================
// SAVE PLAYER PROGRESS
// ===============================

export async function saveProgress() {

    const playerName =
        localStorage.getItem("playerName") || "Player";

    const score =
        Number(localStorage.getItem("gameScore")) || 0;

    const completedLevels = [];

    for (let i = 1; i <= 50; i++) {

        if (
            localStorage.getItem(
                "level" + i + "Completed"
            ) === "true"
        ) {

            completedLevels.push(i);

        }

    }

    const userId =
        localStorage.getItem("playerId") || playerName;


    await setDoc(
        doc(db, "users", userId),
        {
            name: playerName,
            score: score,
            completedLevels: completedLevels,
            lastUpdated: new Date()
        },
        {
            merge: true
        }
    );

}


// ===============================
// GET PLAYER PROGRESS
// ===============================

export async function getPlayerProgress(userId) {

    const userRef =
        doc(db, "users", userId);

    const userSnap =
        await getDoc(userRef);


    if (userSnap.exists()) {

        return userSnap.data();

    }

    return null;
}