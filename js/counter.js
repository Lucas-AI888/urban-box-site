// js/counter.js
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter-val');
    
    // Verificação de segurança caso CDN do GSAP falhe
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseFloat(el.getAttribute('data-target'));
                    el.innerText = target % 1 !== 0 ? target.toFixed(1).replace('.', ',') : target;
                    obs.unobserve(el);
                }
            });
        });
        counters.forEach(counter => observer.observe(counter));
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    counters.forEach(counter => {
        const targetStr = counter.getAttribute('data-target');
        const target = parseFloat(targetStr);
        const isDecimal = target % 1 !== 0;
        
        // Inicia visualmente limpo
        counter.innerHTML = "0";

        const obj = { val: 0 };

        gsap.to(obj, {
            val: target,
            duration: 2.5,
            ease: "circ.out",
            scrollTrigger: {
                trigger: counter,
                start: "top 95%", // Ativa quando o contador entra 5% na tela
                once: true
            },
            onUpdate: () => {
                if (isDecimal) {
                    counter.innerHTML = obj.val.toFixed(1).replace('.', ',');
                } else {
                    counter.innerHTML = Math.round(obj.val);
                }
            }
        });
    });
});
