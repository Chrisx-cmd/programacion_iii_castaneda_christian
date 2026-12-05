type CoordenadaSucursal = [number, number];
const sucursalCentro: CoordenadaSucursal = [-0.1807, -78.4678];
console.log('Coordenadas de la sucursal:', sucursalCentro);

const sucursalNorte: CoordenadaSucursal = [-0.15, -78.48];
console.log('Coordenadas de la sucursal norte:', sucursalNorte);
console.log('Latitud:', sucursalCentro[0]);
console.log('Longitud:', sucursalCentro[1]);

sucursalCentro[0] = -0.181;
sucursalCentro[1] = -78.468;
console.log('Coordenadas actualizadas:', sucursalCentro);
console.log('Cantidad de coordenadas:', sucursalCentro.length);

type ColorRGB = [number, number, number];
const colorMarca: ColorRGB = [8, 126, 139];
console.log('Color de marca RGB:', colorMarca);
console.log('Rojo:', colorMarca[0]);
console.log('Verde:', colorMarca[1]);
console.log('Azul:', colorMarca[2]);

const datoCliente: [string, number] = ['Edad', 25];
console.log('Dato del cliente:', datoCliente);
console.log('Campo:', datoCliente[0]);
console.log('Valor:', datoCliente[1]);
datoCliente[0] = 'Experiencia conduciendo';
datoCliente[1] = 5;
console.log('Dato actualizado:', datoCliente);

const precio: number = 3000;
const abono: number = 500;
const resultadoDivision: [number, string] = abono === 0 ? [0, 'Error: división por cero'] : [precio / abono, 'Exitoso'];
const [cuotas, estado] = resultadoDivision;
if (estado === 'Exitoso') {
    console.log('Cantidad de abonos:', cuotas);
}
console.log('Resultado:', cuotas, 'Estado:', estado);