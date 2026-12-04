console.log('Enumeraciones en TypeScript:');
enum CategoriaMoto {
    Urbana = 'Urbana',
    Deportiva = 'Deportiva',
    DobleProposito = 'Doble propósito',
}

const categoriaDestacada: CategoriaMoto = CategoriaMoto.Deportiva;
console.log('Categoría destacada:', categoriaDestacada);

enum EstadoInventario {
    Disponible = 1,
    Reservada,
    EnMantenimiento,
}

const estadoActual: EstadoInventario = EstadoInventario.Disponible;
console.log('Estado actual del inventario:', estadoActual);

console.log('Uniones en TypeScript:');
type IdentificadorMoto = number | string;
const idNumerico: IdentificadorMoto = 123;
console.log('ID numérico:', idNumerico);
const idAlfanumerico: IdentificadorMoto = 'IM-123';
console.log('ID alfanumérico:', idAlfanumerico);

type ResultadoConsulta = 'Exitoso' | 'Pendiente' | 'Error';
const resultado: ResultadoConsulta = 'Exitoso';
console.log('Resultado de la consulta:', resultado);

console.log('Uniones de tipos literales:');
type DireccionRecorrido = 'Norte' | 'Sur' | 'Este' | 'Oeste';
const direccion1: DireccionRecorrido = 'Norte';
console.log('Recorrido 1:', direccion1);
const direccion2: DireccionRecorrido = 'Este';
console.log('Recorrido 2:', direccion2);

type Marcha = 1 | 2 | 3 | 4 | 5 | 6;
const marchaActual: Marcha = 3;
console.log('Marcha actual:', marchaActual);