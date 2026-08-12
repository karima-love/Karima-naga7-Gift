/* =========================================
   CONFIG - Personalization Variables
   ========================================= */
const CONFIG = {
    girlfriendName: "حبيبتي", // Can change to her real name if desired
    score: "298 / 320",
    percentage: "93.13%",
    relationshipDate: "22 / 11 / 2023",
    password: "Forever Together"
};

/* =========================================
   DOM Elements
   ========================================= */
const bgMusic = document.getElementById("bgMusic");
const musicFallback = document.getElementById("music-fallback");
const startMusicBtn = document.getElementById("start-music-btn");
const musicControl = document.getElementById("music-control");
const musicIcon = musicControl.querySelector(".music-icon");

const passwordScreen = document.getElementById("password-screen");
const passwordInput = document.getElementById("password-input");
const passwordSubmit = document.getElementById("password-submit");
const passwordError = document.getElementById("password-error");

const mainContent = document.getElementById("main-content");
const openingScreen = document.getElementById("opening-screen");
const continueBtn = document.getElementById("continue-btn");
const theExperience = document.getElementById("the-experience");

const revealGiftBtn = document.getElementById("reveal-gift-btn");
const giftContent = document.getElementById("gift-content");

const interactiveHeart = document.getElementById("interactive-heart");
const heartMessage = document.getElementById("heart-message");
const finalLoveBtn = document.getElementById("final-love-btn");
const finalOverlay = document.getElementById("final-overlay");

/* =========================================
   Initialization & Injections
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
    // Inject Config Data
    document.getElementById("config-date").innerText = CONFIG.relationshipDate;
    document.getElementById("config-score").innerText = CONFIG.score;
    document.getElementById("config-percentage").innerText = CONFIG.percentage;
    
    // Set Audio Volume
    bgMusic.volume = 0.35;
});

/* =========================================
   Music Logic
   ========================================= */
async function startMusic() {
    try {
        await bgMusic.play();
        musicControl.classList.remove("hidden");
        musicFallback.classList.add("hidden");
    } catch (error) {
        console.log("Autoplay blocked. Waiting for user interaction.");
        musicFallback.classList.remove("hidden");
    }
}

// Fallback click handler
startMusicBtn.addEventListener("click", () => {
    bgMusic.play().then(() => {
        musicFallback.classList.add("hidden");
        musicControl.classList.remove("hidden");
    }).catch(()=>{});
});

// Any document click as a fallback to start music
document.addEventListener("click", () => {
    if (bgMusic.paused && musicControl.classList.contains("hidden") && passwordScreen.classList.contains("hidden")) {
        bgMusic.play().then(() => {
            musicFallback.classList.add("hidden");
            musicControl.classList.remove("hidden");
        }).catch(()=>{});
    }
}, { once: true });

// Toggle Music Button
musicControl.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicIcon.innerText = "♫";
        musicControl.style.opacity = "1";
    } else {
        bgMusic.pause();
        musicIcon.innerText = "🔇";
        musicControl.style.opacity = "0.5";
    }
});

/* =========================================
   Password Logic
   ========================================= */
function checkPassword() {
    const entered = passwordInput.value.toLowerCase().trim();
    const correct = CONFIG.password.toLowerCase().trim();
    
    if (entered === correct) {
        // Success
        passwordError.classList.add("hidden");
        passwordScreen.style.transition = "opacity 1s ease";
        passwordScreen.style.opacity = "0";
        
        setTimeout(() => {
            passwordScreen.classList.add("hidden");
            mainContent.classList.remove("hidden");
            startMusic(); // Attempt to play music
            triggerOpeningCinematic();
        }, 1000);
    } else {
        // Fail
        passwordError.classList.remove("hidden");
        // Re-trigger animation
        passwordError.style.animation = 'none';
        passwordError.offsetHeight; /* trigger reflow */
        passwordError.style.animation = null; 
    }
}

passwordSubmit.addEventListener("click", checkPassword);
passwordInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkPassword();
});

/* =========================================
   Cinematic & Scroll Animations
   ========================================= */
function triggerOpeningCinematic() {
    const openingTexts = openingScreen.querySelectorAll(".reveal-text");
    openingTexts.forEach(el => {
        el.classList.add("active");
    });
}

continueBtn.addEventListener("click", () => {
    openingScreen.style.transition = "opacity 1s ease";
    openingScreen.style.opacity = "0";
    setTimeout(() => {
        openingScreen.classList.add("hidden");
        theExperience.classList.remove("hidden");
        initializeScrollAnimations();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
});

function initializeScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: unobserve if you only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

/* =========================================
   Gift Reveal
   ========================================= */
revealGiftBtn.addEventListener("click", () => {
    revealGiftBtn.style.display = "none";
    giftContent.classList.remove("hidden");
    giftContent.style.opacity = "0";
    giftContent.style.transform = "scale(0.9)";
    giftContent.style.transition = "all 0.8s ease";
    
    setTimeout(() => {
        giftContent.style.opacity = "1";
        giftContent.style.transform = "scale(1)";
        createTinyHearts(giftContent);
    }, 50);
});

/* =========================================
   Interactive Heart
   ========================================= */
const heartMessages = [
    "أنا فخور بيكي ❤️",
    "إنتي أجمل حاجة حصلتلي.",
    "نجاحك فرحني من قلبي.",
    "وشك حلو عليا.",
    "ربنا يخليكي ليا.",
    "أنا مؤمن بيكي.",
    "لسه الجاي أحلى."
];

interactiveHeart.addEventListener("click", () => {
    // Pulse animation reset
    const heart = interactiveHeart.querySelector(".pulsing-heart");
    heart.style.animation = 'none';
    heart.offsetHeight; 
    heart.style.animation = 'pulse 0.5s ease';
    
    setTimeout(() => {
        heart.style.animation = 'pulse 1.5s infinite';
    }, 500);

    // Random Message
    const randomMsg = heartMessages[Math.floor(Math.random() * heartMessages.length)];
    heartMessage.style.opacity = "0";
    setTimeout(() => {
        heartMessage.innerText = randomMsg;
        heartMessage.style.opacity = "1";
    }, 300);
});

/* =========================================
   Final Celebration Effect
   ========================================= */
finalLoveBtn.addEventListener("click", () => {
    finalOverlay.classList.remove("hidden");
    
    // Increase volume for finale
    let vol = bgMusic.volume;
    let fadeInterval = setInterval(() => {
        if (vol < 0.7) {
            vol += 0.05;
            bgMusic.volume = vol;
        } else {
            clearInterval(fadeInterval);
        }
    }, 200);

    // Trigger overlay fade in
    setTimeout(() => {
        finalOverlay.classList.add("active");
        generateFinalParticles();
    }, 50);
});

function generateFinalParticles() {
    const container = document.getElementById("final-particles");
    const colors = ['#FFFDF8', '#F7D9E3', '#D9A7B5', '#9F5268', '#D6B77A'];
    
    for (let i = 0; i < 100; i++) {
        let particle = document.createElement("div");
        particle.innerText = i % 3 === 0 ? "❤️" : (i % 2 === 0 ? "✨" : "");
        
        if(particle.innerText === "") {
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.width = Math.random() * 10 + 5 + "px";
            particle.style.height = particle.style.width;
            particle.style.borderRadius = "50%";
        }

        particle.style.position = "absolute";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = Math.random() * 100 + "vh";
        particle.style.fontSize = Math.random() * 1.5 + 0.5 + "rem";
        particle.style.opacity = Math.random();
        
        // Random float animation setup inline
        particle.style.transition = `all ${Math.random() * 3 + 2}s ease-in-out`;
        
        container.appendChild(particle);

        // trigger movement
        setTimeout(() => {
            particle.style.transform = `translate(${Math.random() * 200 - 100}px, -${Math.random() * 500 + 100}px) rotate(${Math.random() * 360}deg)`;
            particle.style.opacity = "0";
        }, 50);
    }
}

function createTinyHearts(parent) {
    for (let i = 0; i < 15; i++) {
        let heart = document.createElement("div");
        heart.innerText = "❤️";
        heart.style.position = "absolute";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize = "1.5rem";
        heart.style.pointerEvents = "none";
        heart.style.transition = `all 1s cubic-bezier(0.25, 1, 0.5, 1)`;
        
        parent.appendChild(heart);
        
        setTimeout(() => {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 100 + 50;
            heart.style.transform = `translate(calc(-50% + ${Math.cos(angle)*distance}px), calc(-50% + ${Math.sin(angle)*distance}px)) scale(0)`;
            heart.style.opacity = "0";
        }, 50);
        
        setTimeout(() => heart.remove(), 1050);
    }
}