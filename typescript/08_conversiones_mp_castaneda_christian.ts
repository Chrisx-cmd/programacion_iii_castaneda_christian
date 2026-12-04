const kilometrosTexto: string = '8500';
const revisionKilometros: number = 1500;

const totalParseInt = parseInt(kilometrosTexto, 10) + revisionKilometros;
console.log('Kilómetros con parseInt:', totalParseInt);

const totalNumber = Number(kilometrosTexto) + revisionKilometros;
console.log('Kilómetros con Number:', totalNumber);

const totalUnario = +kilometrosTexto + revisionKilometros;
console.log('Kilómetros con operador unario +:', totalUnario);

const totalComoTexto = totalParseInt.toString();
console.log('Kilómetros convertidos a texto:', totalComoTexto);

const precioTexto: string = '255.7';
const precioConServicio = parseFloat(precioTexto) + revisionKilometros;
console.log('Valor decimal convertido:', precioConServicio);