console.log('Registro de pruebas de manejo');
let prueba = 1;
while (prueba <= 5) {
    console.log('Registrando prueba número ' + prueba + '.');
    prueba++;
}
console.log('Se registraron todas las pruebas.');

console.log('Cuenta regresiva para iniciar una prueba');
let segundos = 10;
while (segundos >= 0) {
    console.log('Faltan ' + segundos + ' segundos para iniciar');
    segundos--;
}

console.log('Recarga del combustible');
let nivelCombustible = 50;
let recarga = 10;
let totalRecargas = 0;
while (nivelCombustible < 100) {
    nivelCombustible += recarga;
    totalRecargas++;
    console.log('Recargando... nivel de combustible: ' + nivelCombustible + '%');
}
console.log('Tanque lleno después de ' + totalRecargas + ' recargas.');

console.log('Consumo de combustible por recorrido');
let combustible = 100;
let consumo = 45;
let recorridos = 0;
while (combustible >= consumo) {
    combustible -= consumo;
    recorridos++;
    console.log('Recorrido realizado, combustible restante: ' + combustible + '%');
    if (combustible < 50) {
        console.log('Advertencia: nivel de combustible bajo: ' + combustible + '%');
    }
}
console.log('No hay suficiente combustible para otro recorrido.');
console.log('Total de recorridos realizados:', recorridos);

console.log('Prueba de manejo con do...while');
let nivelBateria = 50;
do {
    console.log('Revisando batería: ' + nivelBateria + '%');
    nivelBateria -= 15;
} while (nivelBateria > 0);
console.log('Revisión de batería finalizada.');

console.log('Ahorro para comprar una motocicleta');
let ahorro = 800;
let meta = 3000;
let ahorroSemanal = 350;
let semanas = 0;
do {
    ahorro += ahorroSemanal;
    semanas++;
    console.log('Semana ' + semanas + ': ahorro actual: $' + ahorro);
} while (ahorro < meta);
console.log('Meta de ahorro alcanzada después de ' + semanas + ' semanas.');