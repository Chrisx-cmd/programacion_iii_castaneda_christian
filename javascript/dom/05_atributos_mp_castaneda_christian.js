const motocicleta = document.getElementById('motocicleta');
const cambiar = document.getElementById('cambiar');
const verModelo = document.getElementById('verModelo');
const modelo = document.getElementById('modelo');

cambiar.addEventListener('click', function () {
    if (motocicleta.getAttribute('title') === 'Honda CB125F') {
        motocicleta.setAttribute('src', '../../imperium_motors/imagenes/moto_verde.jpg');
        motocicleta.setAttribute('title', 'Yamaha XTZ150');
        motocicleta.setAttribute('alt', 'Motocicleta verde Yamaha XTZ150');
        motocicleta.dataset.modelo = 'Yamaha XTZ150';
        motocicleta.dataset.categoria = 'Doble propósito';
    } else {
        motocicleta.setAttribute('src', '../../imperium_motors/imagenes/moto_azul.jpeg');
        motocicleta.setAttribute('title', 'Honda CB125F');
        motocicleta.setAttribute('alt', 'Motocicleta azul Honda CB125F');
        motocicleta.dataset.modelo = 'Honda CB125F';
        motocicleta.dataset.categoria = 'Urbana';
    }
    modelo.textContent = 'Modelo: ' + motocicleta.dataset.modelo;
});

verModelo.addEventListener('click', function () {
    modelo.textContent = 'Modelo: ' + motocicleta.dataset.modelo + ' Categoría: ' + motocicleta.dataset.categoria;
});

const estado = document.getElementById('estado');
const cambiarEstado = document.getElementById('cambiarEstado');
cambiarEstado.addEventListener('click', function () {
    if (estado.textContent === 'Modelo disponible') {
        estado.style.backgroundColor = '#e4572e';
        estado.style.color = '#ffffff';
        estado.style.borderRadius = '8px';
        estado.textContent = 'Consulta en proceso';
    } else {
        estado.style.backgroundColor = '#087e8b';
        estado.style.color = '#ffffff';
        estado.textContent = 'Modelo disponible';
    }
});