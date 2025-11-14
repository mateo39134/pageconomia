/**
 * script.js
 * Mejora completa: clic en card para reproducir YouTube embebido
 * - Clic en cualquier parte del card
 * - Evita cargas múltiples
 * - Accesible (keyboard support)
 * - Responsive y sin memory leaks
 * - Limpio, moderno y mantenible
 */

document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todos los cards con data-video
    const videoCards = document.querySelectorAll('.video-card[data-video]');

    // Si no hay cards, salir temprano
    if (!videoCards.length) return;

    videoCards.forEach(card => {
        const videoId = card.dataset.video?.trim();
        if (!videoId) return; // Saltar si no hay ID

        const frame = card.querySelector('.video-frame');
        const placeholder = card.querySelector('.video-placeholder');

        // Validar elementos necesarios
        if (!frame || !placeholder) return;

        // Estado de reproducción
        let isPlaying = false;

        // Función para cargar y reproducir el video
        const playVideo = () => {
            if (isPlaying) return;

            // Crear iframe solo una vez
            const iframe = document.createElement('iframe');
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
            iframe.title = `Video de YouTube: ${videoId}`;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            iframe.loading = 'lazy';
            iframe.style.cssText = `
                position: absolute;
                top: 0; left: 0;
                width: 100%; height: 100%;
                border: 0;
                border-radius: inherit;
            `;

            // Insertar iframe
            frame.appendChild(iframe);
            placeholder.style.display = 'none';
            card.classList.add('playing');
            card.style.cursor = 'default';
            card.setAttribute('aria-label', 'Video reproduciéndose');

            isPlaying = true;
        };

        // === EVENTOS ===
        // Clic con ratón
        card.addEventListener('click', playVideo);

        // Soporte para teclado (Enter o Espacio)
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                playVideo();
            }
        });

        // Hacer el card accesible
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Reproducir video');
    });
});
