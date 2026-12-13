class MotocicletaBase {
    constructor(
        public modelo: string,
        protected energia: number,
    ) {}

    obtenerEnergia(): number {
        return this.energia;
    }

    recargar(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('Recarga inválida');
        }
        this.energia += cantidad;
    }

    consumirEnergia(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0 || cantidad > this.energia) {
            throw new Error('Consumo inválido');
        }
        this.energia -= cantidad;
    }
}

class HondaCB extends MotocicletaBase {
    constructor(energia: number) {
        super('Honda CB125F', energia);
    }

    recorrerCiudad(): number {
        this.consumirEnergia(800);
        return 45;
    }

    pruebaUrbana(): number {
        this.consumirEnergia(1000);
        return 60;
    }
}

class YamahaXTZ extends MotocicletaBase {
    constructor(energia: number) {
        super('Yamaha XTZ150', energia);
    }

    recorrerMixto(): number {
        this.consumirEnergia(1500);
        return 85;
    }
}

const honda = new HondaCB(15000);
const xtz = new YamahaXTZ(8000);
console.log(honda.recorrerCiudad());
console.log(honda.obtenerEnergia());
console.log(xtz.recorrerMixto());
console.log(xtz.obtenerEnergia());
