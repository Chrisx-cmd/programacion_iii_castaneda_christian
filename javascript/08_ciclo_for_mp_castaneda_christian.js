console.log('Ciclo for: catálogo de motos');
for (let i = 1; i <= 5; i++) {
    console.log('Consulta número: ' + i);
}

console.log('Cuenta regresiva para la prueba de manejo');
for (let segundos = 10; segundos >= 0; segundos--) {
    if (segundos === 0) {
        console.log('¡Inicia la prueba de manejo!');
    } else {
        console.log('Faltan ' + segundos + ' segundos para iniciar');
    }
}

console.log('Indicador de combustible');
let combustible = 50;
for (let nivel = 0; nivel <= 100; nivel += 10) {
    if (combustible >= nivel) {
        console.log('Nivel de combustible revisado: ' + nivel + '%');
    }
}

const consumoPorRecorrido = 10;
let consumoTotal = 0;
for (let recorrido = 1; recorrido <= 5; recorrido++) {
    consumoTotal += consumoPorRecorrido;
    console.log('Recorrido número: ' + recorrido);
    console.log('Consumo acumulado: ' + consumoTotal + ' unidades');
}
console.log('Consumo total:', consumoTotal, 'unidades');

console.log('Promedio semanal de ventas');
let ventasTotales = 0;
let dias = 7;
for (let dia = 1; dia <= dias; dia++) {
    let ventasDiarias = dia * 2 + 1;
    ventasTotales += ventasDiarias;
    console.log('Día ' + dia + ': ' + ventasDiarias + ' consultas recibidas');
}
console.log('Consultas totales:', ventasTotales);
console.log('Promedio diario:', (ventasTotales / dias).toFixed(2));

console.log('Clasificación de precios');
let precios = [1200, 2400, 1800, 3200, 2700, 900, 4100];
let preciosAccesibles = 0;
let preciosPremium = 0;
for (let indice = 0; indice < precios.length; indice++) {
    if (precios[indice] >= 2500) {
        console.log('Modelo ' + (indice + 1) + ' tiene precio premium');
        preciosPremium++;
    } else {
        console.log('Modelo ' + (indice + 1) + ' tiene precio accesible');
        preciosAccesibles++;
    }
}
console.log('Modelos de precio accesible:', preciosAccesibles);
console.log('Modelos de precio premium:', preciosPremium);

console.log('Revisión de precios con for...of');
for (let precio of precios) {
    if (precio < 1500) {
        console.log('Modelo con precio menor a 1500:', precio);
    }
}

console.log('Recorrer categorías de motos con for...of');
const categorias = ['Urbana', 'Deportiva', 'Doble propósito', 'Scooter'];
for (const categoria of categorias) {
    console.log('Categoría:', categoria);
}

let motocicleta = {
    modelo: 'Yamaha XTZ150',
    cilindrada: 149,
    combustible: 100,
    servicios: ['Mantenimiento', 'Repuestos', 'Accesorios'],
};
console.log('Recorrer propiedades con for...in');
for (const propiedad in motocicleta) {
    console.log(propiedad + ': ' + motocicleta[propiedad]);
    if (propiedad === 'servicios') {
        console.log('Servicios incluidos:');
        for (const servicio of motocicleta[propiedad]) {
            console.log('- ' + servicio);
        }
    }
}

let ventas = [
    { modelo: 'Honda CB125F', unidades: 18, meta: 20, asesor: 'Christian' },
    { modelo: 'Yamaha FZ-S FI', unidades: 20, meta: 20, asesor: 'Marco' },
    { modelo: 'Yamaha XTZ150', unidades: 14, meta: 20, asesor: 'Alex' },
];
let metasCumplidas = 0;
for (let venta of ventas) {
    let porcentaje = (venta.unidades / venta.meta) * 100;
    console.log(venta.modelo + ' vendido por ' + venta.asesor + ' con ' + porcentaje.toFixed(2) + '% de la meta');
    if (porcentaje >= 90) {
        metasCumplidas++;
    } else {
        console.log('Meta aún no cumplida para ' + venta.modelo);
    }
}
console.log('Modelos que alcanzaron la meta:', metasCumplidas);

console.log('Uso de break y continue en un ciclo for');
for (let consulta = 1; consulta <= 10; consulta++) {
    if (consulta === 5) {
        console.log('Se alcanzó la consulta 5; se detiene el ciclo');
        break;
    }
    if (consulta % 2 === 0) {
        console.log('Consulta ' + consulta + ' es par; se omite');
        continue;
    }
    console.log('Consulta ' + consulta + ' es impar');
}
for (let consulta = 1; consulta <= 10; consulta++) {
    if (consulta === 7) {
        console.log('Se alcanzó la consulta 7; se detiene el ciclo');
        break;
    }
    if (consulta % 2 === 0) {
        console.log('Consulta ' + consulta + ' es par; se omite');
        continue;
    }
    console.log('Consulta ' + consulta + ' es impar');
}