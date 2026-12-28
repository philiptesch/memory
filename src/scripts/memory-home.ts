export function initMemoryHome() {
    console.log('1. initMemoryHome wird ausgeführt');

    const playButton = document.getElementById('playButton');
    console.log('2. Button:', playButton);

    playButton?.addEventListener('click', () => {
        console.log('3. Button wurde geklickt');

        window.location.href = `${import.meta.env.BASE_URL}src/templates/game.html`;
    });
}