// ==========================================
// CODEGAME - GAME.JS
// LOCAL STORAGE + FIREBASE FIRESTORE
// ==========================================

const TOTAL_LEVELS = 50;


// ==========================================
// FIREBASE SAVE FUNCTION
// ==========================================

async function saveGameToFirebase() {

    try {

        // Import Firebase configuration
        const { db } = await import("./firebase-configuration.js");


        // Get current player ID
        const playerId =
            localStorage.getItem("playerId");


        // If player ID is not available, don't save
        if (!playerId) {

            console.log("No player ID found.");

            return;
        }


        // Import Firestore functions
        const {
            doc,
            setDoc,
            serverTimestamp
        } = await import(
            "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js"
        );


        // Get score
        const score =
            Number(localStorage.getItem("gameScore")) || 0;


        // Get completed levels
        const completedLevels = [];

        for (let i = 1; i <= TOTAL_LEVELS; i++) {

            if (
                localStorage.getItem(
                    "level" + i + "Completed"
                ) === "true"
            ) {

                completedLevels.push(i);
            }
        }


        // Get player name
        const playerName =
            localStorage.getItem("playerName") || "Player";


        // User document using player ID
        const userRef = doc(
            db,
            "users",
            playerId
        );


        // Save game data
        await setDoc(
            userRef,
            {

                name: playerName,

                score: score,

                completedLevels: completedLevels,

                achievements: completedLevels.length,

                updatedAt: serverTimestamp()

            },
            {
                merge: true
            }
        );


        console.log(
            "Game progress saved to Firebase!"
        );

        console.log(
            "Player ID:",
            playerId
        );

        console.log(
            "Score:",
            score
        );

        console.log(
            "Completed Levels:",
            completedLevels
        );


    } catch (error) {

        console.error(
            "Firebase save error:",
            error
        );

    }
}


// ==========================================
// COMPLETE LEVEL
// ==========================================

function completeLevel(levelNumber, points = 10) {

    // Check if level was already completed
    const alreadyCompleted =
        localStorage.getItem(
            "level" + levelNumber + "Completed"
        ) === "true";


    // If already completed, do not add score again
    if (alreadyCompleted) {

        console.log(
            "Level " + levelNumber + " was already completed."
        );

        return;
    }


    // Mark level as completed
    localStorage.setItem(
        "level" + levelNumber + "Completed",
        "true"
    );


    // Add score
    let score =
        Number(localStorage.getItem("gameScore")) || 0;

    score += points;


    localStorage.setItem(
        "gameScore",
        score
    );


    // Unlock next level
    if (levelNumber < TOTAL_LEVELS) {

        localStorage.setItem(
            "level" + (levelNumber + 1) + "Unlocked",
            "true"
        );
    }


    console.log(
        "Level " + levelNumber + " completed!"
    );

    console.log(
        "Score: " + score
    );


    // Save progress to Firebase
    saveGameToFirebase();
}


// ==========================================
// CHECK LEVEL UNLOCKED
// ==========================================

function isLevelUnlocked(levelNumber) {

    // Level 1 is always unlocked
    if (levelNumber === 1) {

        return true;
    }


    return (
        localStorage.getItem(
            "level" + levelNumber + "Unlocked"
        ) === "true"
    );
}


// ==========================================
// CHECK LEVEL COMPLETED
// ==========================================

function isLevelCompleted(levelNumber) {

    return (
        localStorage.getItem(
            "level" + levelNumber + "Completed"
        ) === "true"
    );
}


// ==========================================
// GET SCORE
// ==========================================

function getGameScore() {

    return Number(
        localStorage.getItem("gameScore")
    ) || 0;
}


// ==========================================
// RESET GAME
// ==========================================

function resetGame() {

    // Remove only game progress
    // Keep player login information
    for (let i = 1; i <= TOTAL_LEVELS; i++) {

        localStorage.removeItem(
            "level" + i + "Completed"
        );

        localStorage.removeItem(
            "level" + i + "Unlocked"
        );
    }


    // Level 1 should be unlocked
    localStorage.setItem(
        "level1Unlocked",
        "true"
    );


    // Reset score
    localStorage.setItem(
        "gameScore",
        "0"
    );


    console.log(
        "Game progress has been reset."
    );
}


// ==========================================
// INITIAL GAME SETUP
// ==========================================

function initializeGame() {

    // If score does not exist
    if (
        localStorage.getItem(
            "gameScore"
        ) === null
    ) {

        localStorage.setItem(
            "gameScore",
            "0"
        );
    }


    // Level 1 always unlocked
    localStorage.setItem(
        "level1Unlocked",
        "true"
    );
}


// ==========================================
// RUN SETUP
// ==========================================

initializeGame();