function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150; // en vatios
const tiempoVuelo: number = 2; // en horas
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`El consumo total del motor es: ${consumoTotal} vatios-hora`);

function calcularPotenciaEfectiva(
potenciaNominal: number, eficiencia: number, perdidas: number): number {
return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200; // en vatios
const eficiencia: number = 0.85; // 85% de eficiencia
const perdidas: number = 10; // en vatios
const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`La potencia efectiva es: ${potenciaEfectiva} vatios`);

function puedeAtacar(
energia:number, consumo:number, reserva:number, temperatura:number, incrementoTecnico:number):boolean{
    const energiaDisponible:number=energia-consumo;
    return energiaDisponible>=reserva && temperatura<=100+incrementoTecnico;
}

const autorizado:boolean=puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿El ataque está autorizado? ${autorizado ? "Sí" : "No"}`);

function calcularBalance(produccion:number, consumo:number, horas:number):
{
    balancePorHora:number,
    balanceTotal:number
    superavit:boolean
} {
    const balancePorHora:number=produccion-consumo;
    const balanceTotal:number=balancePorHora*horas;
    const superavit:boolean=produccion>consumo;
    return { balancePorHora, balanceTotal, superavit };
}

const balance=calcularBalance(1000,800,24); // en vatios
console.log(`Balance por hora: ${balance.balancePorHora} vatios Balance total: ${balance.balanceTotal} vatios, Superávit: ${balance.superavit ? "Sí" : "No"}`);
    
interface EstadoVuelo {
    energia:number;
    consumo:number;
    reserva:number;
    temperatura:number;
    incrementoTecnico:number;
}

function evaluarEstadoVuelo(estado:EstadoVuelo): string {
    const {energia, consumo, reserva, temperatura, incrementoTecnico}=estado;
    const puedeAtacar=energia- consumo>= reserva && temperatura<=100+incrementoTecnico;
    if(puedeAtacar){
        return "Vuelo seguro y listo para atacar";
    }else{
        return "Alerta de energia o temperatura, no se puede atacar";
    }
}

const estadoActual: EstadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const mensajeEstado=evaluarEstadoVuelo(estadoActual);
console.log(`Estado del vuelo: ${mensajeEstado}`);

let energiaMazinger: number = 7000; // en kWh
let energiaInstituto: number = 5000; // en kWh
const capacidadMaxima: number = 10000; // en kWh
const reservaInstituto: number = 1000; // en kWh

function recargarMazinger(cantidadSolicitada: number): void {
  if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
    console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
    return;
  } else {
    const espacioDisponible: number = capacidadMaxima - energiaMazinger;
    if (cantidadSolicitada > espacioDisponible) {
      console.log(`No se puede recargar. Solo hay espacio para ${espacioDisponible} kWh.`);
      return;
    } else if (energiaInstituto - cantidadSolicitada < reservaInstituto) {
      console.log(`No se puede recargar. El Instituto necesita mantener una reserva de ${reservaInstituto} kWh.`);
      return;
    } else {
      energiaMazinger += cantidadSolicitada;
      energiaInstituto -= cantidadSolicitada;
      console.log(`Recarga exitosa. Energía de Mazinger: ${energiaMazinger} kWh, Energía del Instituto: ${energiaInstituto} kWh.`);
    }
    console.log(`Energía de Mazinger: ${energiaMazinger} kWh`);
  }
}

recargarMazinger(2000); // Intento de recarga válido
recargarMazinger(4000); // Intento de recarga que excede la capacidad

console.table({ energiaMazinger, energiaInstituto });

function calcularPotencia(potenciaBase: number, eficiencia: number, aplicador?: number) : number {
    let potenciaFinal: number = potenciaBase * eficiencia;
    if (aplicador){
        potenciaFinal *= aplicador;
    }
    return potenciaFinal;
}
const potenciaBase: number = 200;
const eficiencia1: number = 0.85;
const potenciaConAmplificador: number = calcularPotencia(potenciaBase, eficiencia1, 1.2);
console.log("Potencia con amplificador: " + potenciaConAmplificador + "kWh");
const potenciaSinAmplificador: number = calcularPotencia(potenciaBase, eficiencia1);
console.log("Potencia sin amplificador: " + potenciaSinAmplificador + "kWh");

function calcularDistanciaVuelo(
    energia: number, velocidad: number,
    consumoMinuto: number = 200, reserva: number = 2500): number {
    const energiaUtilizable: number = Math.max(0, energia - reserva);
    const minutoVuelo: number = energiaUtilizable / consumoMinuto;
    const horasVuelo: number = minutoVuelo / 60;
    return velocidad * horasVuelo;
  }

const energiaDisponible: number = 7000;
const velocidadVuelo: number = 300; // en km/h
const distanciaMaxima: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo);
console.log(`Distancia máxima de vuelo: ${distanciaMaxima.toFixed(2)} km`);
const distanciaMaximaConParametros: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo, 250, 2000);
console.log(`Distancia máxima de vuelo con parámetros personalizados: ${distanciaMaximaConParametros.toFixed(2)} km`);