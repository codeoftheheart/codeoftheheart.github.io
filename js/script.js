// ===================================
// CODE OF THE HEART - INTERACTIVE JS
// By Tobe Nwanna (parody edition)
// ===================================

// Set release date (December 25, 2025)
const releaseDate = new Date('2025-12-25T00:00:00').getTime();

// ===================================
// COUNTDOWN TIMER
// ===================================

function updateCountdown() {
    const now = new Date().getTime();
    const distance = releaseDate - now;

    // Calculate time units
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update DOM elements
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');

    // If countdown is finished
    if (distance < 0) {
        document.getElementById('countdown').innerHTML =
            '<p style="font-family: \'Fira Code\', monospace; color: var(--code-green);">THE BOOK HAS BEEN RELEASED!<br>(Just kidding, it\'s still fictional)</p>';
    }
}

// Update countdown every second
updateCountdown();
setInterval(updateCountdown, 1000);

// ===================================
// MODAL INTERACTIONS
// ===================================

const modal = document.getElementById('modal');
const preorderBtn = document.getElementById('preorderBtn');
const preorderBtn2 = document.getElementById('preorderBtn2');
const closeBtn = document.querySelector('.modal-close');
const modalButton = document.querySelector('.modal-button');

// Open modal when preorder buttons are clicked
function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

preorderBtn.addEventListener('click', openModal);
preorderBtn2.addEventListener('click', openModal);

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeModal);
modalButton.addEventListener('click', closeModal);

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===================================
// SMOOTH SCROLLING
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// EASTER EGG: KONAMI CODE
// ===================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Create a special modal for the easter egg
    const easterEggModal = document.createElement('div');
    easterEggModal.className = 'modal active';
    easterEggModal.innerHTML = `
        <div class="modal-content" style="border-color: var(--code-green);">
            <span class="modal-close" onclick="this.parentElement.parentElement.remove(); document.body.style.overflow='auto';">&times;</span>
            <h2 style="color: var(--code-green);">Achievement Unlocked!</h2>
            <div class="modal-code">
                <code>🎮 KONAMI CODE ACTIVATED 🎮

Congratulations! You've discovered the secret easter egg.

As a reward, here's an exclusive alternate title for Tobe's book:

"GIT COMMIT -m 'added feelings': A Romantasy for Engineers"

or

"500 Internal Server Error: Love Not Found"

or

"The Async/Await of Love: A Promise That Never Resolves"

Keep being awesome, you legendary code wizard! ✨</code>
            </div>
            <button class="modal-button" style="background: var(--code-green);" onclick="this.parentElement.parentElement.remove(); document.body.style.overflow='auto';">Epic! Close This</button>
        </div>
    `;
    document.body.appendChild(easterEggModal);
    document.body.style.overflow = 'hidden';
}

// ===================================
// PARALLAX EFFECT (SUBTLE)
// ===================================

let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero');

    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });

    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// ===================================
// CONSOLE EASTER EGG
// ===================================

console.log('%c📚 CODE OF THE HEART 💻', 'font-size: 24px; font-weight: bold; color: #b794f4; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cBy Tobe Nwanna', 'font-size: 16px; color: #00ff41;');
console.log('%c\nLooking at the console, eh? You must be a developer too!', 'font-size: 14px; color: #58a6ff;');
console.log('%cFun fact: This entire page was built as a parody.\nBut if enough people want it, maybe Tobe will actually write the book! 😄', 'font-size: 12px; color: #8b949e;');
console.log('%c\nTry entering the Konami Code for a secret... 🎮', 'font-size: 12px; color: #ff6b6b; font-style: italic;');
console.log('%c↑ ↑ ↓ ↓ ← → ← → B A', 'font-size: 14px; color: #b794f4; font-family: monospace;');

// ===================================
// BUTTON HOVER EFFECTS
// ===================================

const buttons = document.querySelectorAll('.cta-button');

buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transition = 'all 0.3s ease';
    });
});

// ===================================
// LOADING ANIMATION COMPLETE
// ===================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 50);
});
