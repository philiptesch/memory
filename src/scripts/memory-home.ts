export function initMemoryHome() {
    const playButton = document.getElementById('playButton');

    playButton?.addEventListener('click', () => {

        window.location.href = `src/templates/game.html`;
    });
}