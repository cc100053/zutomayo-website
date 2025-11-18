document.addEventListener('DOMContentLoaded', () => {
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                typeAnimation(el);
                observer.unobserve(el);
            }
        });
    }, options);

    const elementsToAnimate = document.querySelectorAll('.activity-desc');
    elementsToAnimate.forEach(el => {
        // Get height and store text
        const height = el.getBoundingClientRect().height;
        const text = el.textContent;
        el.setAttribute('data-original-text', text);

        // Set min-height and clear text
        el.style.minHeight = `${height}px`;
        el.textContent = '';

        // Observe
        observer.observe(el);
    });

    function typeAnimation(el) {
        const text = el.getAttribute('data-original-text');
        let i = 0;
        el.classList.add('typing');

        const type = () => {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
                setTimeout(type, 30);
            } else {
                el.classList.remove('typing');
                el.style.minHeight = ''; // Remove min-height after animation
            }
        };
        type();
    }
});