const cilindradas: number[] = [125, 150, 149, 190, 250];
console.log('Cilindradas:', cilindradas);

const modelos: Array<string> = ['Honda CB125F', 'Yamaha FZ-S FI', 'Yamaha XTZ150'];
console.log('Modelos:', modelos);

const disponibilidad: boolean[] = [true, false, true];
console.log('Disponibilidad:', disponibilidad);

console.log('Primera cilindrada:', cilindradas[0]);
console.log('Segundo modelo:', modelos[1]);
console.log('Tercera disponibilidad:', disponibilidad[2]);

cilindradas[2] = 155;
console.log('Cilindradas actualizadas:', cilindradas);

modelos.push('Honda XR190');
console.log('Modelos actualizados:', modelos);

disponibilidad.pop();
console.log('Disponibilidad actualizada:', disponibilidad);
console.log('Cantidad de cilindradas:', cilindradas.length);
console.log('Cantidad de modelos:', modelos.length);
console.log('Cantidad de estados:', disponibilidad.length);

type Motocicleta = {
    id: number;
    modelo: string;
    precio: number;
    disponible: boolean;
};

const moto1: Motocicleta = { id: 1, modelo: 'Honda CB125F', precio: 2200, disponible: true };
const moto2: Motocicleta = { id: 2, modelo: 'Yamaha FZ-S FI', precio: 3100, disponible: false };
const moto3: Motocicleta = { id: 3, modelo: 'Yamaha XTZ150', precio: 3400, disponible: true };
const inventarioMotos: Motocicleta[] = [moto1, moto2, moto3];
console.log('Inventario:', inventarioMotos);

const catalogo: Array<Motocicleta> = [
    { id: 4, modelo: 'Honda XR190', precio: 3900, disponible: true },
    { id: 5, modelo: 'Suzuki Gixxer', precio: 2800, disponible: false },
    { id: 6, modelo: 'Yamaha Crypton', precio: 1800, disponible: true },
];
console.log('Catálogo:', catalogo);

if (catalogo.length > 0) {
    console.log('Primera moto:', catalogo[0]);
    console.log('Segunda moto:', catalogo[1]);
    console.log('Tercera moto:', catalogo[2]);
} else {
    console.log('El catálogo está vacío.');
}

const motosDisponibles: Motocicleta[] = catalogo.filter(moto => moto.disponible);
console.log('Motos disponibles:', motosDisponibles);
const nombresModelos: string[] = catalogo.map(moto => moto.modelo);
console.log('Nombres de modelos:', nombresModelos);