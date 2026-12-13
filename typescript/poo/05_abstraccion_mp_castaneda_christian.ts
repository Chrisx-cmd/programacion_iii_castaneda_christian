abstract class FuenteEnergiaMoto {
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number,
    ) {}

    abstract generarEnergia(horas: number): number;
    abstract calcularCosto(horas: number): number;

    mostrarInformacion(): void {
        console.log(`Fuente de energía: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad}`);
        console.log(`Eficiencia: ${this.eficiencia}`);
    }
}

class CargadorRapido extends FuenteEnergiaMoto {
    override generarEnergia(horas: number): number {
        return horas * 500;
    }

    override calcularCosto(horas: number): number {
        return horas * 10;
    }
}

class CargadorSolar extends FuenteEnergiaMoto {
    override generarEnergia(horas: number): number {
        return horas * 200;
    }

    override calcularCosto(horas: number): number {
        return horas * 5;
    }
}

const rapido = new CargadorRapido('Cargador rápido', 12000, 90);
const solar = new CargadorSolar('Cargador solar', 5000, 75);
console.log(rapido.generarEnergia(5));
console.log(rapido.calcularCosto(5));
rapido.mostrarInformacion();
console.log(solar.generarEnergia(5));
console.log(solar.calcularCosto(5));
solar.mostrarInformacion();
