// State variables
let noCount = 0;
let noButtonPosition = { x: 0, y: 0 };

// Get elements
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const mainCard = document.getElementById('mainCard');
const successCard = document.getElementById('successCard');

// Handle Yes button click
yesButton.addEventListener('click', () => {
    mainCard.style.display = 'none';
    successCard.style.display = 'block';
});

// Handle No button hover/movement
function handleNoHover() {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    noButtonPosition = { x: randomX, y: randomY };
    noCount++;
    
    // Update button styles
    updateButtons();
}

// Update button sizes and position
function updateButtons() {
    // Yes button grows
    const yesSize = 100 + noCount * 20;
    yesButton.style.fontSize = `${yesSize}%`;
    
    // No button shrinks
    const noSize = Math.max(50 - noCount * 5, 30);
    noButton.style.fontSize = `${noSize}%`;
    
    // No button moves
    noButton.style.transform = `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`;
}

// Mouse hover for desktop
noButton.addEventListener('mouseenter', handleNoHover);

// Touch events for mobile
noButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleNoHover();
});
