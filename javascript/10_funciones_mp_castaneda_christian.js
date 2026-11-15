console.log('Imperium Motors: funciones en JavaScript');

function abrirSucursal() {
    console.log('La sucursal está abierta, bienvenido a Imperium Motors');
}

abrirSucursal();
abrirSucursal();
abrirSucursal();

function asesorarCliente(nombre) {
    console.log('El asesor ' + nombre + ' está listo para ayudarte a elegir una moto');
}

asesorarCliente('Christian');
asesorarCliente('Marco');

function actualizarCombustible(nivelActual, recarga) {
    let nivelTotal = nivelActual + recarga;
    if (nivelTotal > 100) {
        nivelTotal = 100;
    }
    console.log('Nivel de combustible actualizado: ' + nivelTotal + '%');
    return nivelTotal;
}

let combustibleMoto = 50;
combustibleMoto = actualizarCombustible(combustibleMoto, 30);
combustibleMoto = actualizarCombustible(combustibleMoto, 40);

console.log('Calcular descuentos en motocicletas');
function calcularDescuento(precio, descuento) {
    let precioFinal = precio - (precio * (descuento / 100));
    return precioFinal;
}

let precioOriginal = 3000;
let porcentajeDescuento = 10;
let precioConDescuento = calcularDescuento(precioOriginal, porcentajeDescuento);
console.log('Precio original: ' + precioOriginal + ', precio con descuento: ' + precioConDescuento);

function evaluarPruebaManejo(nivelCombustible, respuestasCorrectas, totalPreguntas) {
    let porcentajeCorrecto = (respuestasCorrectas / totalPreguntas) * 100;
    if (nivelCombustible < 20) {
        console.log('Advertencia: combustible bajo, nivel actual: ' + nivelCombustible + '%');
    }
    if (porcentajeCorrecto >= 70) {
        console.log('Prueba aprobada con ' + porcentajeCorrecto + '% de respuestas correctas');
    } else {
        console.log('Prueba no aprobada: ' + porcentajeCorrecto + '% de respuestas correctas');
    }
}

evaluarPruebaManejo(15, 8, 10);
evaluarPruebaManejo(80, 5, 10);