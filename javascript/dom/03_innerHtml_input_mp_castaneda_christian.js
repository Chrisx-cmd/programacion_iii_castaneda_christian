const mensaje = document.getElementById('mensaje');
const saludo = document.getElementById('saludo');

mensaje.textContent = 'Conoce las opciones de Imperium Motors';
saludo.innerHTML = '<strong>Modelos disponibles</strong>';

const ficha = document.getElementById('ficha');
ficha.innerHTML = `
    <h2>Honda CB</h2>
    <p>Categoría: Urbana</p>
    <p>Cilindrada: 125 cc</p>
    <p>Estado: Disponible para consulta</p>
`;

const nombre = document.getElementById('nombre');
const saludar = document.getElementById('saludar');
const registrar = document.getElementById('registrar');
registrar.addEventListener('click', function () {
    const nombreCliente = nombre.value.trim();
    console.log('Cliente registrado:', nombreCliente);
    saludar.textContent = nombreCliente ? 'Hola, ' + nombreCliente : 'Escribe tu nombre para registrarte';
});