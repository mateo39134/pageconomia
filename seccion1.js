/ script.js - FUNCIONA 100% - CLIC EN CUALQUIER PARTE DEL CARD
document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.video-card');

    cards.forEach(card => {
        const videoId = card.getAttribute('data-video');
        const frame = card.querySelector('.video-frame');
        const placeholder = card.querySelector('.video-placeholder');

        // CLIC EN TODO EL CARD
        card.addEventListener('click', function () {
            // Evitar doble carga
            if (card.classList.contains('playing')) return;

            const iframe = document.createElement('iframe');
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            iframe.loading = 'lazy';
            iframe.style.width = '100%';
            iframe.style.height = '100%';
            iframe.style.border = '0';

            frame.appendChild(iframe);
            placeholder.style.display = 'none';
            card.classList.add('playing');
            card.style.cursor = 'default'; // Cambia cursor
        });
    });
});
