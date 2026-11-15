console.log("Rick y Morty: Funciones en JavaScriot")

function abrirPortal(){
    console.log ("Portal abierto. Vamos a otra dimension!")
}

abrirPortal();
abrirPortal();
abrirPortal();

function pilotoNave(nombre){
    console.log("El piloto "+ nombre + " esta a bordo de la nave ");
}
pilotoNave("Rick");
pilotoNave("Morty");

function recargarPistola (energiaActual, recarga){
    let energiaTotal = energiaActual + recarga;
    if (energiaTotal > 100){
        energiaTotal =100;
    }
    console.log("pistola de portales recargado, nivel de energia: " + energiaTotal + "%");
    return energiaTotal;
}
let energiaPistola = 50;
energiaPistola = recargarPistola(energiaPistola, 30);
energiaPistola = recargarPistola(energiaPistola, 40);

console.log ("Calcular descuentos interdimensionales");
function calcularDescuento(precio, descuento) {
    let precioFinal = precio - (precio * (descuento /100));
    return precioFinal;
}
let precioOriginal = 100;
let porcentajeDescuento = 20;
let precioConDescuento = calcularDescuento(precioOriginal,porcentajeDescuento);
console.log("Precio orginal: " + precioOriginal + ", Precio con descuento: " + precioConDescuento);

function evaluarCombustibleExamen(combustible, correctas, totalPreguntas) {
    let porcentajeCorrectas = (correctas / totalPreguntas) * 100;
    if (combustible < 20) {
        console.log("Advertencia: Combustible bajo, Nivel actual: " + combustible + "%");
    }
    if (combustible >= 70) {
        console.log("Felicidades has aprobado el examen con un: " + porcentajeCorrectas + "% de respuestas correctas");
    } else {
        console.log("lo siento, has reprobado el examen con un " + porcentajeCorrectas + "% de respuestas correctas")
    }
}
evaluarCombustibleExamen(15,8,10);
evaluarCombustibleExamen(15,8,10);




