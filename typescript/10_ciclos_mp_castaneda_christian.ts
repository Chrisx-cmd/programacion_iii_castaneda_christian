const lecturasOdometro: number[] = [450, -1, 788, 0, 1200, 1500, 2000, -50, 650];

let registrosValidos: number = 0;
let revisionesPendientes: number = 0;
let lecturasInvalidas: number = 0;

for (const kilometros of lecturasOdometro) {
    if (kilometros < 0) {
        lecturasInvalidas++;
        console.log(`Lectura de odómetro inválida: ${kilometros}`);
    } else if (kilometros <= 1000) {
        console.log(`Motocicleta dentro del intervalo de revisión: ${kilometros} km`);
        revisionesPendientes++;
    } else {
        console.log(`Lectura válida, fuera del intervalo inicial: ${kilometros} km`);
        registrosValidos++;
    }
}

console.log(`Total de registros válidos fuera del intervalo: ${registrosValidos}`);
console.log(`Total de revisiones pendientes: ${revisionesPendientes}`);
console.log(`Total de lecturas inválidas: ${lecturasInvalidas}`);