// ==========================
// 1. Music Player
// ==========================
const music = document.getElementById('bg-music');
const btn = document.getElementById('music-btn');
const icon = document.getElementById('music-icon');
const text = document.getElementById('music-text');

// Set initial state
if (music.paused) {
    icon.textContent = '▶️';
    text.textContent = 'Play Music';
} else {
    icon.textContent = '⏸️';
    text.textContent = 'Pause Music';
}

// Toggle play/pause
btn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        icon.textContent = '⏸️';
        text.textContent = 'Pause Music';
    } else {
        music.pause();
        icon.textContent = '▶️';
        text.textContent = 'Play Music';
    }
});

// Keep button text/icons updated
music.addEventListener('play', () => {
    icon.textContent = '⏸️';
    text.textContent = 'Pause Music';
});
music.addEventListener('pause', () => {
    icon.textContent = '▶️';
    text.textContent = 'Play Music';
});

// ==========================
// 2. Click Sound for All Buttons and Links
// ==========================

// Load default click sound
const clickSound = new Audio('coin-257878.mp3');
clickSound.volume = 0.2;

// Load Play Game special click sound
const playGameClick = new Audio('game-start-6104.mp3');
playGameClick.volume = 0.2;

// Select all buttons and links
const allClickable = document.querySelectorAll('button, a');

// Select Play Game button specifically by href
const playGameBtn = document.querySelector('.project-buttons a.project-link'); 
// simplest, first .project-link in project-buttons div


// Add click sound to all except Play Game
allClickable.forEach(el => {
    if (el !== playGameBtn) {
        el.addEventListener('click', () => {
            clickSound.currentTime = 0;
            clickSound.play();
        });
    }
});

// Add special click sound for Play Game button
if (playGameBtn) {
    playGameBtn.addEventListener('click', () => {
        playGameClick.currentTime = 0;
        playGameClick.play();
    });
}

