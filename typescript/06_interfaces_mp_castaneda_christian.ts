type PerfilCliente = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const cliente1: PerfilCliente = {
    nombre: 'Christian',
    edad: 25,
    correo: 'christian@example.com',
    activo: true,
};
console.log('Cliente 1:', `${cliente1.nombre}, ${cliente1.edad}, ${cliente1.correo}, ${cliente1.activo}`);

interface Motocicleta {
    id: number;
    modelo: string;
    precio: number;
    disponible: boolean;
}

const motocicleta1: Motocicleta = {
    id: 1,
    modelo: 'Honda CB125F',
    precio: 2200,
    disponible: true,
};
console.log('Motocicleta 1:', `${motocicleta1.id}, ${motocicleta1.modelo}, ${motocicleta1.precio}, ${motocicleta1.disponible}`);

const motocicleta2: Motocicleta = {
    id: 2,
    modelo: 'Yamaha FZ-S FI',
    precio: 3100,
    disponible: false,
};
console.log('Motocicleta 2:', `${motocicleta2.id}, ${motocicleta2.modelo}, ${motocicleta2.precio}, ${motocicleta2.disponible}`);

const inventario: Array<Motocicleta> = [motocicleta1, motocicleta2];
console.log('Lista de motocicletas:', inventario);
inventario.forEach((moto) => {
    console.log(`ID: ${moto.id}, Modelo: ${moto.modelo}, Precio: ${moto.precio}, Disponible: ${moto.disponible}`);
});