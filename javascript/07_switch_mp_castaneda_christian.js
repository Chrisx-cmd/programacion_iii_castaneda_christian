let modeloSeleccionado = 2;
switch (modeloSeleccionado) {
    case 1:
        console.log('Modelo seleccionado: Honda CB');
        break;
    case 2:
        console.log('Modelo seleccionado: Yamaha FZ');
        break;
    case 3:
        console.log('Modelo seleccionado: Yamaha XT');
        break;
    case 4:
        console.log('Modelo seleccionado: edición especial Imperium Motors');
        break;
    default:
        console.log('Modelo no encontrado');
}

let cliente = 'Christian';
switch (cliente) {
    case 'Christian':
    case 'Marco':
        console.log('Bienvenido a Imperium Motors');
        break;
    case 'Asesor':
        console.log('Panel de asesoría de ventas');
        break;
    default:
        console.log('Cliente no registrado');
}

let porcentajeCombustible = 50;
switch (true) {
    case porcentajeCombustible > 0 && porcentajeCombustible <= 25:
        console.log('Nivel de combustible bajo');
        break;
    case porcentajeCombustible > 25 && porcentajeCombustible <= 50:
        console.log('Nivel de combustible medio');
        break;
    case porcentajeCombustible > 50 && porcentajeCombustible <= 75:
        console.log('Nivel de combustible alto');
        break;
    case porcentajeCombustible > 75 && porcentajeCombustible <= 100:
        console.log('Tanque casi lleno');
        break;
    default:
        console.log('Nivel de combustible desconocido');
}

console.log('Calculadora de compra');
let precio = 3000;
let pago = 500;
let operacion = 'resta';
let resultado;
switch (operacion) {
    case 'suma':
        resultado = precio + pago;
        console.log('Suma:', resultado);
        break;
    case 'resta':
        resultado = precio - pago;
        console.log('Saldo pendiente:', resultado);
        break;
    case 'multiplicacion':
        resultado = precio * pago;
        console.log('Multiplicación:', resultado);
        break;
    case 'division':
        resultado = precio / pago;
        console.log('División:', resultado);
        break;
    default:
        console.log('Operación desconocida');
}

if (resultado !== undefined) {
    console.log('Resultado de la operación', operacion + ':', resultado);
}