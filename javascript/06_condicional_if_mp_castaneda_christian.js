console.log('Condicional if para venta de motos');
let unidadesDisponibles = 5;
console.log('Condicional simple if');
if (unidadesDisponibles >= 0) {
    console.log('La cantidad disponible es válida');
}

console.log('Condicional if-else: disponibilidad');
let stock = 4;
if (stock > 0) {
    console.log('La moto está disponible');
} else {
    console.log('No hay unidades disponibles');
}

console.log('Condicional if-else if: categoría de moto');
let categoria = 'urbana';
if (categoria === 'urbana') {
    console.log('Ideal para recorridos por la ciudad');
} else if (categoria === 'deportiva') {
    console.log('Modelo de estilo deportivo');
} else {
    console.log('Consulta otras categorías disponibles');
}

console.log('Condicional if anidado');
let clienteTieneLicencia = true;
let motoDisponible = true;
if (clienteTieneLicencia) {
    if (motoDisponible) {
        console.log('Puede realizar la prueba de manejo');
    } else {
        console.log('Tiene licencia, pero el modelo no está disponible');
    }
}

console.log('Condicional if con operadores lógicos');
let tieneLicencia = true;
let tieneEquipo = true;
if (tieneLicencia && tieneEquipo) {
    console.log('Requisitos completos para la prueba');
} else {
    console.log('Falta cumplir algún requisito para la prueba');
}

console.log('Autorización de una prueba de manejo');
let edad = 22;
let licenciaVigente = 'si';
let asesorDisponible = 'si';
let motoEnMantenimiento = 'no';
if (
    edad >= 18 &&
    licenciaVigente === 'si' &&
    asesorDisponible === 'si' &&
    !(motoEnMantenimiento === 'si')
) {
    console.log('Prueba de manejo autorizada');
} else {
    if (edad < 18) {
        console.log('El cliente debe ser mayor de edad');
    }
    if (licenciaVigente === 'no') {
        console.log('Se requiere una licencia vigente');
    }
    if (asesorDisponible === 'no') {
        console.log('No hay un asesor disponible');
    }
    if (motoEnMantenimiento === 'si') {
        console.log('La moto está en mantenimiento');
    }
}

console.log('Evaluación de ventas del mes');
let metaUnidades = 20;
let unidadesVendidasMes = 16;
let ingresosMes = 48000;
let devoluciones = 1;
let bonificacion = 0;
let porcentajeMeta = (unidadesVendidasMes / metaUnidades) * 100;
let unidadesNetas = unidadesVendidasMes - devoluciones;
console.log('RESULTADOS DEL MES:');
if (porcentajeMeta >= 90) {
    console.log('Meta de ventas cumplida con éxito');
} else if (porcentajeMeta >= 70 && porcentajeMeta < 90) {
    console.log('Meta de ventas cumplida parcialmente');
} else if (porcentajeMeta >= 50 && porcentajeMeta < 70) {
    console.log('Resultado regular, se requiere mejorar');
} else {
    console.log('Meta no alcanzada');
}

console.log('Evaluación de bonificación');
if (porcentajeMeta >= 90 && ingresosMes >= 40000) {
    bonificacion = 1000;
    console.log('Bonificación por desempeño:', bonificacion);
} else {
    console.log('No se asigna bonificación por desempeño');
}

console.log('Evaluación de entrega');
let documentacionCompleta = 'si';
let motoPreparada = 'si';
if (documentacionCompleta === 'si' && motoPreparada === 'si') {
    console.log('Entrega lista para el cliente');
} else if (documentacionCompleta === 'no' && motoPreparada === 'si') {
    console.log('Moto lista, falta completar documentos');
} else if (documentacionCompleta === 'si' && motoPreparada === 'no') {
    console.log('Documentación completa, falta preparar la moto');
} else {
    console.log('Falta documentación y preparación de la moto');
}

console.log('Resumen del mes');
console.log('Unidades de la meta:', metaUnidades);
console.log('Unidades vendidas:', unidadesVendidasMes);
console.log('Porcentaje de cumplimiento:', porcentajeMeta.toFixed(2) + '%');
console.log('Ingresos:', ingresosMes);
console.log('Devoluciones:', devoluciones);
console.log('Unidades netas:', unidadesNetas);
console.log('Bonificación:', bonificacion);