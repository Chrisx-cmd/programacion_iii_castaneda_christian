class MotocicletaBase {
    constructor(
        public modelo: string,
        protected energia: number,
    ) {}

    obtenerEnergia(): number {
        return this.energia;
    }

    consumirEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0 || cantidad > this.energia) {
            throw new Error('Consumo inválido');
        }
        this.energia -= cantidad;
    }

    atacar(): number {
        this.consumirEnergia(500);
        return 1000;
    }
}

class HondaCB extends MotocicletaBase {
    constructor(energia: number) {
        super('Honda CB125F', energia);
    }

    recorridoDeportivo(): number {
        this.consumirEnergia(1000);
        return 4500;
    }

    override atacar(): number {
        this.consumirEnergia(400);
        return 700;
    }
}

class YamahaXTZ extends MotocicletaBase {
    constructor(energia: number) {
        super('Yamaha XTZ150', energia);
    }

    recorridoMixto(): number {
        this.consumirEnergia(1500);
        return 850;
    }

    override atacar(): number {
        this.consumirEnergia(300);
        return 500;
    }
}

const honda = new HondaCB(15000);
const xtz = new YamahaXTZ(8000);
console.log(honda.atacar());
console.log(xtz.atacar());
