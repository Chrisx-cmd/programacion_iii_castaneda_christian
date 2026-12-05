const lecturaRadar: number[] = [450, -1, 788, 0, 1200, 1500, 2000, -50, 650];

let objetivosValidos: number = 0;
let objetivosEnAlcance: number = 0;
let LecturasInvalidas: number = 0;

for (const distancia of lecturaRadar) {
    if (distancia < 0) {
        LecturasInvalidas++;
        console.log(`Lectura inválida: ${distancia}`);
    } else if (distancia <= 1000) {
        console.log(`Objetivo en alcance: ${distancia}`);
        objetivosEnAlcance++;
    } else {
        console.log(`Objetivo válido pero fuera de alcance: ${distancia}`);
        objetivosValidos++;
    }
}
console.log(`Total de objetivos válidos: ${objetivosValidos}`);
console.log(`Total de objetivos en alcance: ${objetivosEnAlcance}`);
console.log(`Total de lecturas inválidas: ${LecturasInvalidas}`);