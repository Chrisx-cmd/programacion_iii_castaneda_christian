let motocicleta = {
    modelo: 'Honda CB125F',
    cilindrada: 125,
    categoria: 'Urbana',
    combustible: 100,
    averiada: false,
    capacidadPasajeros: 2,
};

console.log('Información de la motocicleta:');
console.log('Modelo: ' + motocicleta.modelo);
console.log('Cilindrada: ' + motocicleta['cilindrada'] + ' cc');
console.log('Categoría: ' + motocicleta['categoria']);
console.log('Nivel de combustible: ' + motocicleta.combustible + '%');
console.log('Estado: ' + (motocicleta.averiada ? 'En mantenimiento' : 'Disponible'));

console.log('Agregar propiedades a la motocicleta');
motocicleta.color = 'Azul';
console.log('Color: ' + motocicleta.color);
motocicleta['garantiaMeses'] = 12;
console.log('Garantía: ' + motocicleta['garantiaMeses'] + ' meses');

console.log('Actualizar información de la motocicleta');
motocicleta.combustible = 80;
console.log('Nuevo nivel de combustible: ' + motocicleta.combustible + '%');
motocicleta['averiada'] = true;
console.log('Nuevo estado: ' + (motocicleta.averiada ? 'En mantenimiento' : 'Disponible'));
console.log('Motocicleta actualizada:', motocicleta);

console.log('Eliminar una propiedad de la motocicleta');
delete motocicleta.capacidadPasajeros;
console.log("Propiedad 'capacidadPasajeros' eliminada");
console.log('Motocicleta:', motocicleta);

console.log('Recorrer las propiedades de la motocicleta');
for (let propiedad in motocicleta) {
    console.log(propiedad + ': ' + motocicleta[propiedad]);
}

let inventarioAccesorios = {
    cascos: 5,
    guantes: 10,
    baules: 3,
};
let totalAccesorios = 0;
for (let accesorio in inventarioAccesorios) {
    totalAccesorios += inventarioAccesorios[accesorio];
    console.log('Total de accesorios contabilizados: ' + totalAccesorios);
}