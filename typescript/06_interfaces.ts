type Perfil = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const perfil1: Perfil = {
    nombre: "Juan",
    edad: 30,
    correo: "juan@example.com",
    activo: true
};
console.log("Perfil 1:", `${perfil1.nombre}, ${perfil1.edad}, ${perfil1.correo}, ${perfil1.activo}`);

interface producto {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const producto1: producto = {
    id: 1,
    nombre: "Monitor",
    precio: 500,
    disponible: true
};
console.log("Producto 1:", `${producto1.id}, ${producto1.nombre}, ${producto1.precio}, ${producto1.disponible}`);

const producto2: producto = {
    id: 2,
    nombre: "Impresora",
    precio: 300,
    disponible: false
};
console.log("Producto 2:", `${producto2.id}, ${producto2.nombre}, ${producto2.precio}, ${producto2.disponible}`);

const productos: Array<producto> = [producto1, producto2];
console.log("Lista de productos:", productos);
productos.forEach((producto) => {
    console.log(`ID: ${producto.id}, Nombre: ${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});