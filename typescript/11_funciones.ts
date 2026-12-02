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