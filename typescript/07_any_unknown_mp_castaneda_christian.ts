let lecturaSensor: any = '8500';
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;

let lecturaOdometro: any = '8500';
const kilometrosAdicionales: number = 1500;
const kilometrosSinValidar = lecturaOdometro + kilometrosAdicionales;
console.log('Odómetro sin validar:', kilometrosSinValidar);
lecturaOdometro = 8500;
const kilometrosValidos = lecturaOdometro + kilometrosAdicionales;
console.log('Odómetro numérico:', kilometrosValidos);

const lecturaDesconocida: unknown = '8500';
if (typeof lecturaDesconocida === 'string') {
    const kilometrosTotales = parseInt(lecturaDesconocida, 10) + kilometrosAdicionales;
    console.log('Kilómetros totales después de validar:', kilometrosTotales);
} else {
    console.log('La lectura del odómetro no es una cadena.');
}

function detenerEntrega(mensaje: string): never {
    throw new Error(mensaje);
}

const kilometraje: number = 120000;
const limiteMantenimiento: number = 100000;
if (kilometraje > limiteMantenimiento) {
    try {
        detenerEntrega('La motocicleta requiere mantenimiento antes de la entrega.');
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log('Entrega pausada:', error.message);
        }
    }
}
console.log('Sistema de revisión de motocicletas activo.');