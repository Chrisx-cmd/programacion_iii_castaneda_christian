const energiaRecibida = "8500";
const recargaEnergia: number = 1500;

// Conversion de string a number utilizando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log("Energía total:", energiaTotal);

// Conversion de string a number utilizando Number
const energiaTotalNumero = Number(energiaRecibida) + recargaEnergia;
console.log("Energía total:", energiaTotal);


//Otra forma de conversion usando el operador unario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log("Energía total 2:", energiaTotal2);

// Conversion de numero a string
const energiaRecibidaString = energiaTotal.toString();
console.log("Energía recibida como string:", energiaRecibidaString);

const energiaTotalString2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargaEnergia;
console.log("Energía total como float:", energiaTotalFloat);