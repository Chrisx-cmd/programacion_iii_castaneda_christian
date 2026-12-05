function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150;
const tiempoRecorrido: number = 2;
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoRecorrido);
console.log(`El consumo estimado del motor es: ${consumoTotal} unidades`);

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200;
const eficiencia: number = 0.85;
const perdidas: number = 10;
const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`Potencia efectiva: ${potenciaEfectiva} W`);

function puedeRealizarPrueba(combustible: number, consumo: number, reserva: number, temperatura: number, limiteTemperatura: number): boolean {
    const combustibleDisponible: number = combustible - consumo;
    return combustibleDisponible >= reserva && temperatura <= limiteTemperatura;
}

const pruebaAutorizada: boolean = puedeRealizarPrueba(7000, 3000, 1000, 90, 105);
console.log(`¿Se autoriza la prueba de manejo? ${pruebaAutorizada ? 'Sí' : 'No'}`);

function calcularBalanceInventario(ingresos: number, ventas: number, dias: number): {
    balanceDiario: number;
    balanceTotal: number;
    haySuperavit: boolean;
} {
    const balanceDiario: number = ingresos - ventas;
    const balanceTotal: number = balanceDiario * dias;
    const haySuperavit: boolean = ingresos > ventas;
    return { balanceDiario, balanceTotal, haySuperavit };
}

const balance = calcularBalanceInventario(1000, 800, 24);
console.log(`Balance diario: ${balance.balanceDiario}, total: ${balance.balanceTotal}, superávit: ${balance.haySuperavit ? 'Sí' : 'No'}`);

interface EstadoMotocicleta {
    combustible: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    limiteTemperatura: number;
}

function evaluarEstadoMoto(estado: EstadoMotocicleta): string {
    const { combustible, consumo, reserva, temperatura, limiteTemperatura } = estado;
    const listaParaPrueba = combustible - consumo >= reserva && temperatura <= limiteTemperatura;
    return listaParaPrueba ? 'Motocicleta lista para la prueba' : 'Revisar combustible o temperatura';
}

const estadoActual: EstadoMotocicleta = {
    combustible: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    limiteTemperatura: 105,
};
console.log('Estado:', evaluarEstadoMoto(estadoActual));

let combustibleMoto: number = 7000;
let combustibleTaller: number = 5000;
const capacidadMaxima: number = 10000;
const reservaTaller: number = 1000;

function recargarMotocicleta(cantidadSolicitada: number): void {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        console.log('Cantidad inválida: ingresa un entero positivo.');
        return;
    }

    const espacioDisponible: number = capacidadMaxima - combustibleMoto;
    if (cantidadSolicitada > espacioDisponible) {
        console.log(`No se puede recargar; solo hay espacio para ${espacioDisponible} unidades.`);
        return;
    }
    if (combustibleTaller - cantidadSolicitada < reservaTaller) {
        console.log(`La reserva del taller debe mantenerse en ${reservaTaller} unidades.`);
        return;
    }

    combustibleMoto += cantidadSolicitada;
    combustibleTaller -= cantidadSolicitada;
    console.log(`Recarga exitosa. Moto: ${combustibleMoto}, taller: ${combustibleTaller}.`);
}

recargarMotocicleta(2000);
recargarMotocicleta(4000);
console.table({ combustibleMoto, combustibleTaller });

function calcularPotencia(potenciaBase: number, eficiencia: number, multiplicador?: number): number {
    let potenciaFinal: number = potenciaBase * eficiencia;
    if (multiplicador !== undefined) {
        potenciaFinal *= multiplicador;
    }
    return potenciaFinal;
}

const potenciaBase: number = 200;
const eficienciaMotor: number = 0.85;
console.log('Potencia con mejora:', calcularPotencia(potenciaBase, eficienciaMotor, 1.2), 'W');
console.log('Potencia estándar:', calcularPotencia(potenciaBase, eficienciaMotor), 'W');

function calcularDistancia(kilometros: number, velocidad: number, consumoPorMinuto: number = 200, reserva: number = 2500): number {
    const distanciaUtilizable: number = Math.max(0, kilometros - reserva);
    const minutosRecorrido: number = distanciaUtilizable / consumoPorMinuto;
    const horasRecorrido: number = minutosRecorrido / 60;
    return velocidad * horasRecorrido;
}

const kilometrosDisponibles: number = 7000;
const velocidadPromedio: number = 60;
console.log(`Distancia estimada: ${calcularDistancia(kilometrosDisponibles, velocidadPromedio).toFixed(2)} km`);
console.log(`Distancia con parámetros personalizados: ${calcularDistancia(kilometrosDisponibles, velocidadPromedio, 250, 2000).toFixed(2)} km`);