abstract class FuenteEnergia{
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ){

    }
    abstract generarEnergia(horas: number): number;
    abstract calcularCosto(horas: number): number;

    mostrarInformacion(): void{
        console.log(`Fuente de energia: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad}`);
        console.log(`Eficiencia: ${this.eficiencia}`);
    }
}

class reactorFotonico extends FuenteEnergia{
    override generarEnergia(horas: number): number{
        return horas *500;
    }
    override calcularCosto(horas: number): number{
        return horas*1000;
    }
}
class generadorSolar extends FuenteEnergia{
    override generarEnergia(horas: number): number{
        return horas *200;
    }
    override calcularCosto(horas: number): number{
        return horas*500;
    }
}
const reactor = new reactorFotonico("Reactor Fotonico", 12000, 90);
const solar = new generadorSolar("Generador solar", 5000, 75);
reactor.generarEnergia(50);
reactor.calcularCosto(55);
reactor.mostrarInformacion();
solar.generarEnergia(50);
solar.calcularCosto(55);
solar.mostrarInformacion();

const generadorSolarUte = new generadorSolar("Generador Ute", 5000, 33);
generadorSolarUte.generarEnergia(50);
generadorSolarUte.calcularCosto(55);
generadorSolarUte.mostrarInformacion();