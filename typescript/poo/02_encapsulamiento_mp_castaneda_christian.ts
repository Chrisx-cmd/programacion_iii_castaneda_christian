class MotocicletaService {
    private energia: number;
    private capacidadMaxima: number;

    constructor(energia: number, capacidadMaxima: number) {
        if (!Number.isFinite(capacidadMaxima) || capacidadMaxima <= 0 ||
            !Number.isFinite(energia) || energia > capacidadMaxima) {
            throw new Error('Configuración energética inválida');
        }
        this.capacidadMaxima = capacidadMaxima;
        this.energia = energia;
    }

    obtenerEnergia(): number {
        return this.energia;
    }

    recargarEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('Cantidad de recarga inválida');
        }
        if (this.energia + cantidad > this.capacidadMaxima) {
            throw new Error('Capacidad máxima superada');
        }
        this.energia += cantidad;
    }

    consumirEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('Consumo inválido');
        }
        if (cantidad > this.energia) {
            throw new Error('Energía insuficiente');
        }
        this.energia -= cantidad;
    }
}

const honda = new MotocicletaService(10000, 15000);
try {
    honda.recargarEnergia(3000);
    honda.consumirEnergia(4000);
    console.log('Energía disponible:', honda.obtenerEnergia());
} catch (error: unknown) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}
