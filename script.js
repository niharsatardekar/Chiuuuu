
// ==========================================
// 1. BACKGROUND MUSIC + WELCOME SCREEN
// ==========================================

const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

const welcomeScreen = document.getElementById("welcomeScreen");
const startSurpriseBtn = document.getElementById("startSurpriseBtn");

let isPlaying = false;


// Start anniversary surprise
if (startSurpriseBtn) {

    startSurpriseBtn.addEventListener("click", async () => {

        try {

            // Start background music
            await music.play();

            isPlaying = true;

            // Update music button
            if (musicBtn) {
                musicBtn.innerHTML = "♫ Pause Music";
            }

            // Hide welcome screen
            welcomeScreen.classList.add("hide");

        } catch (error) {

            startSurpriseBtn.textContent =
                "Tap Again to Start Music 💗";

            console.log("Music could not start:", error);

        }

    });

}


// Play and Pause music button
if (musicBtn) {

    musicBtn.addEventListener("click", async () => {

        if (!isPlaying) {

            try {

                await music.play();

                isPlaying = true;

                musicBtn.innerHTML = "♫ Pause Music";

            } catch (error) {

                console.log("Music could not play:", error);

            }

        } else {

            music.pause();

            isPlaying = false;

            musicBtn.innerHTML = "♫ Play Music";

        }

    });

}


// ==========================================
// 2. RELATIONSHIP COUNTER
// ==========================================

// Relationship started on 29 April 2026

const startDate = new Date(2026, 3, 29, 0, 0, 0);


function updateCounter() {

    const now = new Date();

    let difference = now - startDate;

    if (difference < 0) {
        difference = 0;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");


    if (daysElement) daysElement.textContent = days;

    if (hoursElement) hoursElement.textContent = hours;

    if (minutesElement) minutesElement.textContent = minutes;

    if (secondsElement) secondsElement.textContent = seconds;

}


// Start counter
updateCounter();

setInterval(updateCounter, 1000);


// ==========================================
// 3. FLOATING HEARTS ANIMATION
// ==========================================

const heartsContainer = document.getElementById("hearts-container");

const heartSymbols = ["❤️", "💕", "💗", "💖", "💘"];


function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 15 + 15) + "px";

    heart.style.animationDuration =
        (Math.random() * 4 + 5) + "s";


    heartsContainer.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 9000);

}


// Create hearts every 700 milliseconds
setInterval(createHeart, 700);


// ==========================================
// 4. SMOOTH SCROLL TO MEMORIES
// ==========================================

function scrollToMemories() {

    const memories = document.getElementById("memories");

    if (memories) {

        memories.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// ==========================================
// 5. SURPRISE POPUP
// ==========================================

const surpriseBtn = document.getElementById("surpriseBtn");

const surprisePopup = document.getElementById("surprisePopup");

const closePopup = document.getElementById("closePopup");


// Open surprise popup
if (surpriseBtn && surprisePopup) {

    surpriseBtn.addEventListener("click", () => {

        surprisePopup.classList.add("show");

    });

}


// Close surprise popup
if (closePopup && surprisePopup) {

    closePopup.addEventListener("click", () => {

        surprisePopup.classList.remove("show");

    });

}


// Close popup by clicking outside
if (surprisePopup) {

    surprisePopup.addEventListener("click", (event) => {

        if (event.target === surprisePopup) {

            surprisePopup.classList.remove("show");

        }

    });

}


// Close popup using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && surprisePopup) {

        surprisePopup.classList.remove("show");

    }

});


// ==========================================
// 6. ANIMATED LOVE LETTER ENVELOPE
// ==========================================

const envelope = document.getElementById("envelope");

const openLetterBtn = document.getElementById("openLetterBtn");

const letterClose = document.getElementById("letterClose");

const envelopeHint = document.getElementById("envelopeHint");


// Open love letter
function openLoveLetter() {

    if (!envelope) return;

    envelope.classList.add("open");

    if (envelopeHint) {

        envelopeHint.textContent =
            "A little letter, written just for you ❤️";

    }

    if (openLetterBtn) {

        openLetterBtn.textContent =
            "Your letter is open 💗";

    }

}


// Close love letter
function closeLoveLetter() {

    if (!envelope) return;

    envelope.classList.remove("open");

    if (envelopeHint) {

        envelopeHint.textContent =
            "Tap the envelope to open your letter 💗";

    }

    if (openLetterBtn) {

        openLetterBtn.textContent =
            "Open My Letter 💌";

    }

}


// Tap envelope to open
if (envelope) {

    envelope.addEventListener("click", () => {

        if (envelope.classList.contains("open")) return;

        openLoveLetter();

    });

}


// Open and close using button
if (openLetterBtn) {

    openLetterBtn.addEventListener("click", () => {

        if (envelope && envelope.classList.contains("open")) {

            closeLoveLetter();

        } else {

            openLoveLetter();

        }

    });

}


// Close using X button
if (letterClose) {

    letterClose.addEventListener("click", (event) => {

        event.stopPropagation();

        closeLoveLetter();

    });

}


// ==========================================
// 7. END OF ANNIVERSARY WEBSITE JAVASCRIPT
// ==========================================
