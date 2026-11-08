console.log('Operadores aritméticos');
let precioMoto = 3000;
let abono = 500;
console.log('Suma:', precioMoto + abono);
console.log('Resta:', precioMoto - abono);
console.log('Multiplicación:', precioMoto * 2);
console.log('División:', precioMoto / 2);
console.log('Módulo:', precioMoto % abono);

console.log('Operadores de comparación');
console.log('El precio es igual al abono:', precioMoto == abono);
console.log('El precio es diferente del abono:', precioMoto != abono);
console.log('El precio es mayor que el abono:', precioMoto > abono);
console.log('El precio es menor que el abono:', precioMoto < abono);
console.log('El precio es mayor o igual al abono:', precioMoto >= abono);
console.log('El precio es menor o igual al abono:', precioMoto <= abono);

console.log('Operadores lógicos');
let tieneLicencia = true;
let hayDisponibilidad = false;
console.log('Licencia AND disponibilidad:', tieneLicencia && hayDisponibilidad);
console.log('Licencia OR disponibilidad:', tieneLicencia || hayDisponibilidad);
console.log('NOT licencia:', !tieneLicencia);
console.log('NOT disponibilidad:', !hayDisponibilidad);

console.log('Operadores de asignación');
let presupuesto = 2000;
console.log('Presupuesto inicial:', presupuesto);
presupuesto += 500;
console.log('Después de presupuesto += 500:', presupuesto);
presupuesto -= 300;
console.log('Después de presupuesto -= 300:', presupuesto);
presupuesto *= 2;
console.log('Después de presupuesto *= 2:', presupuesto);
presupuesto /= 4;
console.log('Después de presupuesto /= 4:', presupuesto);
presupuesto %= 3;
console.log('Después de presupuesto %= 3:', presupuesto);

console.log('Operadores de incremento y decremento');
let unidadesVendidas = 10;
console.log('Valor inicial:', unidadesVendidas);
unidadesVendidas++;
console.log('Después de unidadesVendidas++:', unidadesVendidas);
unidadesVendidas--;
console.log('Después de unidadesVendidas--:', unidadesVendidas);

console.log('Operadores de concatenación');
let nombre = 'Imperium';
let sucursalNombre = 'Motors';
let nombreCompleto = nombre + ' ' + sucursalNombre;
console.log('Nombre del negocio:', nombreCompleto);

console.log('Operadores de comparación estricta');
let cilindradaNumero = 150;
let cilindradaTexto = '150';
console.log('Igualdad estricta:', cilindradaNumero === cilindradaTexto);
console.log('Diferencia estricta:', cilindradaNumero !== cilindradaTexto);
console.log('Mayor que:', cilindradaNumero > cilindradaTexto);
console.log('Menor que:', cilindradaNumero < cilindradaTexto);
console.log('Mayor o igual que:', cilindradaNumero >= cilindradaTexto);
console.log('Menor o igual que:', cilindradaNumero <= cilindradaTexto);

console.log('Operador ternario');
let edadCliente = 20;
let mensajeEdad = edadCliente >= 18 ? 'Puede solicitar una prueba de manejo' : 'Debe acudir con un adulto';
console.log(mensajeEdad);

console.log('Tabla de multiplicar del precio base');
const precioBase = 5;
console.log('5 x 1 =', precioBase * 1);
console.log('5 x 2 =', precioBase * 2);
console.log('5 x 3 =', precioBase * 3);
console.log('5 x 4 =', precioBase * 4);
console.log('5 x 5 =', precioBase * 5);
console.log('5 x 6 =', precioBase * 6);
console.log('5 x 7 =', precioBase * 7);
console.log('5 x 8 =', precioBase * 8);
console.log('5 x 9 =', precioBase * 9);
console.log('5 x 10 =', precioBase * 10);

console.log('División de valores entre 5');
console.log(`5 ÷ ${precioBase} = ${5 / precioBase}`);
console.log(`10 ÷ ${precioBase} = ${10 / precioBase}`);
console.log(`15 ÷ ${precioBase} = ${15 / precioBase}`);
console.log(`20 ÷ ${precioBase} = ${20 / precioBase}`);
console.log(`25 ÷ ${precioBase} = ${25 / precioBase}`);
console.log(`30 ÷ ${precioBase} = ${30 / precioBase}`);
console.log(`35 ÷ ${precioBase} = ${35 / precioBase}`);
console.log(`40 ÷ ${precioBase} = ${40 / precioBase}`);
console.log(`45 ÷ ${precioBase} = ${45 / precioBase}`);
console.log(`50 ÷ ${precioBase} = ${50 / precioBase}`);