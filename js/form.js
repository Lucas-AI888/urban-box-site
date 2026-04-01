// js/form.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('lead-form');
    if (!form) return;

    const btn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnSpinner = document.getElementById('btn-spinner');

    const validators = {
        nome: (val) => val.trim().length > 2,
        telefone: (val) => val.replace(/\D/g, '').length >= 10,
        email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        perfil: (val) => val !== null && val.trim() !== '',
        agreed: (checked) => checked === true
    };

    // Masks basicas
    const telInput = document.getElementById('telefone');
    if(telInput) {
        telInput.addEventListener('input', function(e) {
            let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        let dataToSubmit = {};

        // Reset erros
        form.querySelectorAll('.error-msg').forEach(el => el.classList.add('hidden'));

        // Validação
        ['nome', 'telefone', 'email', 'perfil'].forEach(fieldId => {
            const input = document.getElementById(fieldId);
            const val = input.value;
            if (!validators[fieldId](val)) {
                input.nextElementSibling.classList.remove('hidden');
                isValid = false;
            } else {
                dataToSubmit[fieldId] = val;
            }
        });

        const agreedCheckbox = document.getElementById('agreed');
        if (!validators.agreed(agreedCheckbox.checked)) {
            document.getElementById('agreed-error').classList.remove('hidden');
            isValid = false;
        }

        const msgInput = document.getElementById('mensagem');
        if(msgInput) {
            dataToSubmit['mensagem'] = msgInput.value.trim();
        }

        if (isValid) {
            // Loading State
            btnText.innerText = 'Processando...';
            btnSpinner.classList.remove('hidden');
            btn.disabled = true;
            btn.classList.add('opacity-80', 'cursor-not-allowed');

            // GTM Event
            if(window.dataLayer) {
                window.dataLayer.push({
                    'event': 'form_submit',
                    'form_name': 'lead_capture_home',
                    'user_profile': dataToSubmit.perfil
                });
            }

            // Simulando requisição de salvamento/API (1s) antes de jogar pro Zap
            setTimeout(() => {
                const textMsg = `Olá! Meu nome é ${dataToSubmit.nome}. Tenho interesse na franquia Urban Box. Meu perfil é: ${dataToSubmit.perfil}.${dataToSubmit.mensagem ? ' Minha mensagem: ' + dataToSubmit.mensagem : ''}`;
                const wppUrl = `https://api.whatsapp.com/send?phone=5541998087695&text=${encodeURIComponent(textMsg)}`;
                
                // Redireciona
                window.location.href = wppUrl;
                
                // Reset visual para caso o user volte (back button cache)
                btnText.innerText = 'Enviar Aplicação Rápida';
                btnSpinner.classList.add('hidden');
                btn.disabled = false;
                btn.classList.remove('opacity-80', 'cursor-not-allowed');
                form.reset();
            }, 1000);
        }
    });
});
