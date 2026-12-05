type Coordenada = [number, number];
const punto: Coordenada = [10, 20];
console.log("Coordenada del punto:", punto);

const otraCoordenada: Coordenada = [30, 40];
console.log("Otra coordenada:", otraCoordenada);

// Accediendo a los elementos de la tupla
console.log("Valor X de la coordenada:", punto[0]);
console.log("Valor Y de la coordenada:", punto[1]);

// Modificando los valores de la tupla
punto[0] = 15;
punto[1] = 25;
console.log("Coordenada modificada:", punto);

//Longitud de la tupla
console.log("Longitud de la tupla:", punto.length);

type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log("Color RGB:", color);

// Accediendo a los elementos de la tupla RGB
console.log("Valor R del color:", color[0]);
console.log("Valor G del color:", color[1]);
console.log("Valor B del color:", color[2]);

const a: [string, number] = ["Edad", 30];
console.log("Tupla a:", a);

// Accediendo a los elementos de la tupla a
console.log("Nombre del primer elemento de la tupla a:", a[0]);
console.log("Valor del segundo elemento de la tupla a:", a[1]);

// Modificando los valores de la tupla a
a[0] = "Altura";
a[1] = 180;
console.log("Tupla a modificada:", a);

const numberA: number = 10;
const numberB: number = 20;
const divisionResultado: [number, string] = numberB === 0 ? [0, "Error: División por cero"] : [numberA / numberB, "Exitoso"];
const [resultado, estado] = divisionResultado;
if (estado === "Exitoso") {
    console.log("Resultado de la división:", resultado);
}
console.log("Resultado de la división: ", resultado, "Estado:", estado);
