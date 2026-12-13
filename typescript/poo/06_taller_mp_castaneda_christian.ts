const servicios = [
    { placa: 'IMT-1234', modelo: 'Honda CB125F', tipo: 'mantenimiento', horas: 3, repuestos: 80 },
    { placa: 'IMT-5678', modelo: 'Yamaha FZ-S FI', tipo: 'reparacion', horas: 5, repuestos: 250 },
    { placa: 'IMT-9012', modelo: 'Yamaha XTZ150', tipo: 'mantenimiento', horas: 2, repuestos: 45 },
    { placa: 'IMT-3456', modelo: 'Honda XR190', tipo: 'reparacion', horas: 8, repuestos: 400 },
    { placa: 'IMT-7890', modelo: 'Suzuki Gixxer', tipo: 'diagnostico', horas: 2, repuestos: 0 },
];

class ServicioMotocicleta {
    constructor(
        public placa: string,
        public modelo: string,
        public tipo: string,
        public horas: number,
        public repuestos: number,
    ) {}

    calcularManoObra(): number {
        let tarifa = 20;
        switch (this.tipo) {
            case 'mantenimiento':
            case 'reparacion':
            case 'diagnostico':
                tarifa = 20;
                break;
            default:
                throw new Error('Servicio no válido');
        }
        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.repuestos + this.calcularManoObra();
    }

    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal >= 500) return subtotal * 0.15;
        if (subtotal >= 200) return subtotal * 0.10;
        return 0;
    }

    calcularIVA(): number {
        const baseImponible = this.calcularSubtotal() - this.calcularDescuento();
        return baseImponible * 0.15;
    }

    calcularTotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIVA();
    }
}

const ordenes = servicios.map(servicio => new ServicioMotocicleta(
    servicio.placa,
    servicio.modelo,
    servicio.tipo,
    servicio.horas,
    servicio.repuestos,
));

const facturas = ordenes.map(orden => ({
    placa: orden.placa,
    modelo: orden.modelo,
    repuestos: orden.repuestos,
    manoObra: orden.calcularManoObra(),
    subtotal: orden.calcularSubtotal(),
    descuento: orden.calcularDescuento(),
    iva: orden.calcularIVA(),
    total: orden.calcularTotal(),
}));
console.table(facturas);

let totalFacturasFor = 0;
let mayorFactura = facturas[0];
for (const factura of facturas) {
    totalFacturasFor += factura.total;
    if (factura.total > mayorFactura.total) mayorFactura = factura;
}

const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
const promedioFacturacion = totalFacturas / facturas.length;
console.log('Total Facturas:', totalFacturas.toFixed(2));
console.log('Total Facturas con for:', totalFacturasFor.toFixed(2));
console.log(`Promedio de facturación: ${promedioFacturacion.toFixed(2)}`);
console.log('Factura mayor:', mayorFactura.placa, mayorFactura.modelo);

let mantenimiento = 0;
let reparacion = 0;
let diagnostico = 0;
for (const servicio of servicios) {
    if (servicio.tipo === 'mantenimiento') mantenimiento++;
    else if (servicio.tipo === 'reparacion') reparacion++;
    else if (servicio.tipo === 'diagnostico') diagnostico++;
}
console.log('Total mantenimiento:', mantenimiento);
console.log('Total reparación:', reparacion);
console.log('Total diagnóstico:', diagnostico);

const serviciosConDescuento = facturas.filter(factura => factura.descuento > 0);
console.table(serviciosConDescuento.map(factura => ({
    placa: factura.placa,
    modelo: factura.modelo,
    descuento: factura.descuento,
})));
