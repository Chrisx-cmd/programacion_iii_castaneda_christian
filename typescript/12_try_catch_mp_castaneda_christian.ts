console.log('Iniciando sistema de diagnóstico de Imperium Motors...');
try {
    const lectura = '{"combustible": }';
    const datos: unknown = JSON.parse(lectura);
    console.log('Datos leídos correctamente:', datos);
} catch (error: unknown) {
    if (error instanceof Error) {
        console.error('Error al leer los datos:', error.message);
    }
} finally {
    console.log('Finalizando diagnóstico...');
}
console.log('Sistema de diagnóstico finalizado.');

function calcularCombustibleRestante(combustible: number, consumo: number, reserva: number): number {
    if (consumo > combustible) {
        throw new Error('El consumo no puede superar el combustible disponible.');
    }
    return combustible - consumo - reserva;
}

try {
    const restante = calcularCombustibleRestante(7000, 13000, 1000);
    console.log('Combustible restante:', restante);
} catch (error: unknown) {
    if (error instanceof Error) {
        console.error('Error al calcular el combustible restante:', error.message);
    }
}