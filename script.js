//For "back" button
function askQuest() {
    let txt;
    if (confirm("Are you sure you don't want to finish the game?")) {
        alert("Aww. okay!");
        return true;
    }
    else {
        alert("Yay!");
        return false;
    }
}


//Inside levels
const level1 = [
    {
        scrambled: "PMUJ",
        answer: "JUMP",
        hint: "A quick movement that doesn’t last long.",
        difficulty: "Easy"
    },
    {
        scrambled: "DARBE",
        answer: "BREAD",
        hint: "Something plain that’s almost always there.",
        difficulty: "Easy"
    },
    {
        scrambled: "ESLIM",
        answer: "SMILE",
        hint: "A small change in a face.",
        difficulty: "Easy"
    },
    {
        scrambled: "NIWDOW",
        answer: "WINDOW",
        hint: "A barrier that still lets you see.",
        difficulty: "Easy"
    },
    {
        scrambled: "KOOCL",
        answer: "CLOCK",
        hint: "It keeps going, even when you don’t notice it.",
        difficulty: "Easy"
    }
]

const level2 = [
    {
        scrambled: "TNOUINMAT",
        answer: "MOUNTAIN",
        hint: "A giant that doesn’t move.",
        difficulty: "Medium"
    },
    {
        scrambled: "RNHUTED",
        answer: "THUNDER",
        hint: "A sudden voice from above.",
        difficulty: "Medium"
    },
    {
        scrambled: "LDNEOG",
        answer: "GOLDEN",
        hint: "A shade often linked to something valued.",
        difficulty: "Medium"
    },
    {
        scrambled: "UTRFEU",
        answer: "FUTURE",
        hint: "The part that hasn’t arrived.",
        difficulty: "Medium"
    },
    {
        scrambled: "TRUIPCE",
        answer: "PICTURE",
        hint: "Something held still without being alive.",
        difficulty: "Medium"
    }
]

const level3 = [
    {
        scrambled: "ENRVEDAUT",
        answer: "ADVENTURE",
        hint: "An exploration.",
        difficulty: "Hard"
    },
    {
        scrambled: "YTRNIBALH",
        answer: "LABYRINTH",
        hint: "A twisting, looping, and confusing path.",
        difficulty: "Hard"
    },
    {
        scrambled: "MCIOTIBSY",
        answer: "SYMBIOTIC",
        hint: "live together in harmony(biology).",
        difficulty: "Hard"
    },
    {
        scrambled: "RSIVEUNE",
        answer: "UNIVERSE",
        hint: "The biggest space.",
        difficulty: "Hard"
    },
    {
        scrambled: "RELEHATE",
        answer: "ETHEREAL",
        hint: "other-worldly, CAN describe beauty.",
        difficulty: "Hard"
    }
]

const levels = [level1, level2, level3];

//declarations
var currentLevel = 0;
var currentWord = 0;
var timeLeft = 30;
var timer;
var score = 0;
scrambledW();

//Time
timer = setInterval(function () {
    document.getElementById("timeNum").textContent = timeLeft + "s";

    if (timeLeft <= 0) {
        clearInterval(timer);
        alert("Times up!");
        nextWord();
    } timeLeft--;
}, 1000);

//scrambled words
function scrambledW() {
    const scrambledWord = document.getElementById("word").textContent = levels[currentLevel][currentWord].scrambled;
    document.querySelector(".hint span").textContent = levels[currentLevel][currentWord].hint;
    document.querySelector(".levelNum span").textContent = currentLevel + 1;
    document.getElementById("guess-inp").value = "";
    timeLeft = 30;


}

//Score
function getScore(difficulty) {
    if (difficulty === "Easy") return 1;
    if (difficulty === "Medium") return 2;
    if (difficulty === "Hard") return 3;
    return 0;
}

//Check Button
function checkBtn() {
    let guess = document.getElementById("guess-inp").value.toUpperCase();

    if (guess === levels[currentLevel][currentWord].answer.toUpperCase()) {
        showPopup("CORRECT!!!✅", false);
        score += getScore(levels[currentLevel][currentWord].difficulty);
        document.querySelector(".scoring span").textContent = score;
    }
    else {
        showPopup("WRONG❌!!!", false); // false = not gamover
    }
}

//New Word & level
function nextWord() {
    //next word
    currentWord++;

    if (currentWord >= levels[currentLevel].length) {
        currentWord = 0; //reset
        currentLevel++; //next level kana
    }

    if (currentLevel >= levels.length) {
        clearInterval(timer); //stop time

        showPopup("Congrats, You finished the game! Your total score is: " + score, true);
        return; //the function stops
    }


    scrambledW();

}

//Refresh Button
function refreshBtn() {
    nextWord();
}

//POPUP
function showPopup(message, gameOver) {
    const popupBox = document.querySelector(".popupBox");
    const popupMsg = document.querySelector(".popupMsg");
    const popupBtn = document.getElementById("popupBtn");

    popupMsg.textContent = message;
    popupBox.style.display = "flex";

    if (gameOver) {
        popupBtn.textContent = "Exit";
        popupBtn.onclick = function () {
            window.location.href = "index.html";
        }
    }
    else {
        popupBtn.textContent = "OK";
        popupBtn.onclick = function () {
            closePopup();
            nextWord();
        };
    }

}

function closePopup() {
    const popupBox = document.querySelector(".popupBox");
    popupBox.style.display = "none";
}

//Sign Popup & local storage
function signPopup() {
    document.getElementById("signPopup").style.display = "flex";
}

function closesignPopup() {
    document.getElementById("signPopup").style.display = "none";
}

function validateForm() {
    let playerName = document.forms["game-form"]["username"].value;
    document.forms["game-form"]["username"].value = playerName.trim();

    let valid = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*_).+$/;
    console.log("Regex test:", valid.test(playerName));

    if (playerName.trim() === "") {
        alert("ENTER A NAME!!!");
        return false;
    }
    else if (!valid.test(playerName)) {
        alert("Please enter a valid name.")
        return false;
    }

    let allPlayers = localStorage.getItem("players") || "";

    if (allPlayers.includes(playerName)) {
        localStorage.setItem("playerReturn", "true");
    }
    else {
        localStorage.setItem("playerReturn", "false");

        allPlayers += playerName + ", ";
        localStorage.setItem("players", allPlayers);
    }

    localStorage.setItem("playerName", playerName);

    return true;
}

window.onload = function () {
    let playerName = localStorage.getItem("playerName");
    let playerReturn = localStorage.getItem("playerReturn");

    if (playerReturn === "true") {
        document.getElementById("greetings").textContent = "Welcome back, " + playerName + "!";
    }
    else {
        document.getElementById("greetings").textContent = "Welcome to the game, " + playerName + "!";
    }
}