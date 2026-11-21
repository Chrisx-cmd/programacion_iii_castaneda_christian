console.log(document);
const titulo = document.getElementById('titulo');
console.log(titulo);
titulo.textContent = 'Catálogo de motocicletas';

const estado = document.getElementById('estado');
const botonMoto = document.getElementById('botonMoto');
botonMoto.addEventListener('click', function () {
    console.log('Seleccionando una moto');
    estado.textContent = 'Honda CB125F seleccionada';
    console.log('Texto actualizado en el estado');
    alert('Modelo agregado a tu consulta');
});

const mensaje = document.getElementById('mensaje');
const cambio = document.getElementById('cambio');
cambio.addEventListener('click', function () {
    mensaje.textContent = 'Tu próxima aventura comienza sobre dos ruedas';
});

let consultas = 0;
const contador = document.getElementById('contador');
const nuevaConsulta = document.getElementById('nuevaConsulta');
nuevaConsulta.addEventListener('click', function () {
    consultas += 1;
    contador.textContent = consultas;
});