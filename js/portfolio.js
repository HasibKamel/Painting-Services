/* White Painting portfolio image viewer.
   Only images inside #portfolioGallery open in the lightbox.
   The automatic featured slider is intentionally not affected. */
(() => {
    const gallery = document.getElementById('portfolioGallery');
    const lightbox = document.getElementById('portfolioLightbox');
    const lightboxImage = document.getElementById('portfolioLightboxImage');
    const closeButton = document.getElementById('portfolioLightboxClose');

    if (!gallery || !lightbox || !lightboxImage || !closeButton) return;

    let previouslyFocused = null;

    function openLightbox(image) {
        previouslyFocused = document.activeElement;
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || 'Expanded White Painting project';
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('portfolio-lightbox-open');
        closeButton.focus();
    }

    function closeLightbox() {
        if (!lightbox.classList.contains('is-open')) return;
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('portfolio-lightbox-open');
        lightboxImage.removeAttribute('src');
        if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
            previouslyFocused.focus();
        }
    }

    // Event delegation is limited to the gallery, not the top slider.
    gallery.addEventListener('click', (event) => {
        const button = event.target.closest('.portfolio-gallery-item');
        if (!button || !gallery.contains(button)) return;
        const image = button.querySelector('img');
        if (image) openLightbox(image);
    });

    closeButton.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeLightbox();
    });
})();
