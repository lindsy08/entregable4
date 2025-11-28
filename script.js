const welcomeBtn = document.getElementById('welcomeBtn');

welcomeBtn.addEventListener('click', () => {
    alert('🔍 Hawkins Lab: Conexión establecida.\n\nBienvenido al portal oficial de Stranger Things.');
});

const form = document.getElementById('contactForm');

form.addEventListener('submit', function(event) {
    const name = document.getElementById('name').value.trim();
    const reason = document.getElementById('reason').value.trim();
    const email = document.getElementById('email').value.trim();

    if (name === '' || reason === '' || email === '') {
        alert('⚠️ ALERTA DEL UPSIDE DOWN ⚠️\n\nDebes completar todos los campos antes de continuar.');
        event.preventDefault();
    } else {
        alert('📡 Hawkins Lab:\nTu solicitud fue enviada con éxito.\nMantente alerta… el Demogorgon podría estar cerca.');
    }
});
