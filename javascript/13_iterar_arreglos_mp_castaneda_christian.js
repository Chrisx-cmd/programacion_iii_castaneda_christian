let nivelesCombustible = [30, 50, 70, 40];
let posicion = 2;
let nuevoNivel = 100;
for (let i = 0; i < nivelesCombustible.length; i++) {
    console.log('Posición:', i);
    console.log('Nivel de combustible:', nivelesCombustible[i]);
    if (posicion >= 0 && posicion < nivelesCombustible.length) {
        nivelesCombustible[posicion] = nuevoNivel;
    } else {
        console.log('Posición no válida');
    }
}
console.log('Niveles actualizados:', nivelesCombustible);

let motocicletas = [
    { id: 1, modelo: 'Honda CB125F', cilindrada: 125, precio: 2200 },
    { id: 2, modelo: 'Yamaha FZ-S FI', cilindrada: 150, precio: 3100 },
    { id: 3, modelo: 'Yamaha XTZ150', cilindrada: 149, precio: 3400 },
];
for (let moto of motocicletas) {
    console.log('ID:', moto.id);
    console.log('Modelo:', moto.modelo);
    console.log('Cilindrada:', moto['cilindrada']);
    console.log('Precio:', moto['precio']);
}

console.log('Ventas por modelo');
let ventas = [
    { modelo: 'Honda CB125F', unidades: [3, 5, 4] },
    { modelo: 'Yamaha FZ-S FI', unidades: [2, 3, 3] },
    { modelo: 'Yamaha XTZ150', unidades: [4, 4, 5] },
];
let totalUnidades = 0;
for (let venta of ventas) {
    totalUnidades = 0;
    console.log('Modelo:', venta.modelo);
    for (let unidades of venta.unidades) {
        console.log('Unidades vendidas:', unidades);
        totalUnidades += unidades;
    }
    console.log('Total vendido de ' + venta.modelo + ': ' + totalUnidades);
}

let preciosOriginales = [1200, 2500, 3200, 1800];
let preciosConImpuesto = preciosOriginales.map(precio => {
    return precio * 1.15;
});
console.log('Precios con impuesto:', preciosConImpuesto);

let preciosPremium = preciosOriginales.filter(precio => precio >= 2500);
console.log('Modelos premium por precio:', preciosPremium);

let sumaPrecios = preciosOriginales.reduce((acumulador, precio) => {
    return acumulador + precio;
}, 0);
console.log('Suma de precios del catálogo:', sumaPrecios);