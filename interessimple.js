// seccion2.js - VIDEO NO DESAPARECE
document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.video-card');
    if (!card) return;

    const videoId = card.dataset.video;
    const frame = card.querySelector('.frame');
    const wrapper = card.querySelector('.video-wrapper');

    card.addEventListener('click', () => {
        if (card.classList.contains('playing')) return;

        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.loading = 'lazy';
        iframe.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;border:0;outline:0;z-index:10;';

        frame.appendChild(iframe);
        
        // NO USAR display: none → USAR opacity
        card.classList.add('playing');
    });
});