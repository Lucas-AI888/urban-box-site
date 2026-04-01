document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    
    if(btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
        
        // Hide mobile menu on link click
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => menu.classList.add('hidden'));
        });
    }

    // Sticky Navbar blur on scroll
    const navbar = document.getElementById('navbar');
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('backdrop-blur-md', 'bg-brand-primary/90', 'shadow-sm');
                navbar.classList.remove('bg-transparent', 'bg-brand-primary');
            } else {
                navbar.classList.remove('backdrop-blur-md', 'bg-brand-primary/90', 'shadow-sm');
                
                // Em paginas internas o bg-transparent é bg-brand-primary solido (se faltar a imagem cover do hero)
                // Então adiciona dinâmico
                if(window.location.pathname.includes('index') || window.location.pathname === '/') {
                    navbar.classList.add('bg-transparent');
                } else {
                    navbar.classList.add('bg-brand-primary');
                }
            }
        });
    }

    // GSAP ScrollTrigger Animations (Global Intersection Observer Effect)
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const revealElements = gsap.utils.toArray('.gsap-reveal');
        
        revealElements.forEach(el => {
            gsap.fromTo(el, 
                { autoAlpha: 0, y: 60 },
                { 
                    autoAlpha: 1, 
                    y: 0, 
                    duration: 0.8, 
                    ease: "power3.out", 
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%", // Dispara quando o topo do elemento atinge 85% da viewport
                        toggleActions: "play outline none none" // Não da reverse ao subir, performance melhor.
                    }
                }
            );
        });
    }
});
