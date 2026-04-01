// js/faq.js
document.addEventListener('DOMContentLoaded', () => {
    const faqButtons = document.querySelectorAll('.faq-button');
    
    faqButtons.forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const icon = button.querySelector('.faq-icon');
            
            // Verifica se está aberto baseado na existência de max-height
            const isOpen = content.style.maxHeight;
            
            // Fechar todos os outros abertos para reter atenção (UX Clean)
            document.querySelectorAll('.faq-content').forEach(el => {
                el.style.maxHeight = null;
                el.classList.add('opacity-0');
                el.classList.remove('opacity-100', 'mt-4');
            });
            document.querySelectorAll('.faq-icon').forEach(el => {
                el.style.transform = 'rotate(0deg)';
            });

            // Se não estava aberto, nós o abrimos
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + "px";
                content.classList.remove('opacity-0');
                content.classList.add('opacity-100', 'mt-4');
                icon.style.transform = 'rotate(180deg)';
                
                // Disparo de Evento GTM de interesse
                const questionTitle = button.querySelector('h3').textContent.trim();
                if(window.dataLayer) {
                    window.dataLayer.push({
                        'event': 'faq_opened',
                        'faq_question': questionTitle
                    });
                }
            }
        });
    });
});
