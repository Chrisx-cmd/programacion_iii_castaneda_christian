class Motocicleta {
    modelo: string;
    combustible: number;

    constructor(modelo: string, combustible: number) {
        this.modelo = modelo;
        this.combustible = combustible;
    }

    realizarRecorrido(consumo: number, reserva: number): void {
        if (consumo + reserva > this.combustible) {
            throw new Error('No hay suficiente combustible para completar el recorrido y conservar la reserva.');
        }
        this.combustible -= consumo + reserva;
        console.log(`${this.modelo} completó el recorrido. Combustible restante: ${this.combustible}%`);
    }
}

const honda = new Motocicleta('Honda CB125F', 7000);
const yamaha = new Motocicleta('Yamaha FZ-S FI', 5000);
const xtz = new Motocicleta('Yamaha XTZ150', 6000);

console.log('Modelo:', honda.modelo);
console.log('Combustible:', honda.combustible);
honda.realizarRecorrido(3000, 1000);