const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');
let score = 0;

function moveTarget() {
    const gameContainer = document.getElementById('game-container');
    const containerWidth = gameContainer.clientWidth - target.offsetWidth;
    const containerHeight = gameContainer.clientHeight - target.offsetHeight;

    const randomX = Math.floor(Math.random() * containerWidth);
    const randomY = Math.floor(Math.random() * containerHeight);

    target.style.left = `${randomX}px`;
    target.style.top = `${randomY}px`;
}

target.addEventListener('click', () => {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
    moveTarget(); // Move the target after it's clicked
});

// Initial placement of the target
moveTarget();