const energia = document.getElementById('energia');
const modelo = document.getElementById('modelo');
const disponibilidad = document.getElementById('disponibilidad');
energia.textContent = 'Combustible: 100%';
modelo.textContent = 'Modelo: Honda CB125F';
disponibilidad.textContent = 'Disponibilidad: lista para consulta';

const asesor = document.querySelector('.asesor');
asesor.textContent = 'Asesor: Christian';

const encabezado = document.querySelector('h2');
encabezado.textContent = 'Equipo de ventas';

const seleccion = document.querySelector('#seleccion');
seleccion.textContent = 'Modelo seleccionado para la prueba';

const estadoPrueba = document.querySelector('#prueba .estado');
estadoPrueba.textContent = 'Prueba de manejo disponible';

const categorias = document.querySelectorAll('.categoria');
console.log(categorias);
console.log(categorias.length);

console.log('Consultar categorías por índice');
for (let i = 0; i < categorias.length; i++) {
    console.log(categorias[i].textContent);
}

console.log('Recorrer categorías con forEach');
categorias.forEach(function (categoria) {
    console.log(categoria.textContent);
});

console.log('Recorrer categorías con for...of');
for (let categoria of categorias) {
    console.log(categoria.textContent);
}