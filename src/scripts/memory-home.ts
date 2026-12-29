export function initMemoryHome() {
    const playButton = document.getElementById('playButton');

    playButton?.addEventListener('click', function() {

        window.location.href = `src/templates/settings.html`;
    });
}