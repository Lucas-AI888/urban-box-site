// js/cookie-consent.js
document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    
    // Mostra apenas se localStorage for false/nulo
    if (localStorage.getItem('cookie_consent') === 'true') {
        if(banner) banner.classList.add('hidden');
        dispatchEventGTM();
    } else {
        if(banner) banner.classList.remove('hidden');
    }

    if(acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('cookie_consent', 'true');
            banner.classList.add('hidden');
            dispatchEventGTM();
        });
    }

    function dispatchEventGTM() {
        if(window.dataLayer) {
            window.dataLayer.push({'event': 'cookie_consent_granted'});
        }
    }
});
