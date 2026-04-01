// js/counter.js
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter-val');
    
    // Intersection Observer to trigger counting
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const countUp = (el) => {
        const target = parseFloat(el.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const isDecimal = target % 1 !== 0;

        const counterInterval = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            // Easing simples de easeOut
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = target * easeProgress;

            if (isDecimal) {
                el.innerText = current.toFixed(1).replace('.', ',');
            } else {
                el.innerText = Math.round(current);
            }

            if (frame >= totalFrames) {
                clearInterval(counterInterval);
                if(isDecimal) el.innerText = target.toFixed(1).replace('.', ',');
                else el.innerText = target;
            }
        }, frameRate);
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                obs.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
});
