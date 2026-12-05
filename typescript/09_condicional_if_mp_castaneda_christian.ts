const potenciaMotor: number = 80;
const estadoNeumaticos: number = 60;
const disponibilidad: number = 70;
const nivelEvaluacion: number = potenciaMotor + estadoNeumaticos + disponibilidad;

let clasificacion: 'Baja' | 'Media' | 'Alta' | 'Excelente';
if (nivelEvaluacion < 100) {
    clasificacion = 'Baja';
} else if (nivelEvaluacion < 200) {
    clasificacion = 'Media';
} else if (nivelEvaluacion < 300) {
    clasificacion = 'Alta';
} else {
    clasificacion = 'Excelente';
}
console.log('Puntaje de evaluación:', nivelEvaluacion, 'Clasificación:', clasificacion);

const combustible: number = 7000;
const consumoRecorrido: number = 3000;
const reservaCombustible: number = 1000;
const estadoRecorrido: string = combustible - consumoRecorrido >= reservaCombustible ? 'Recorrido seguro' : 'Revisar combustible';
console.log('Estado del recorrido:', estadoRecorrido);

const motosEnStock: number | null = null;
const stockEstimado: number = 5;
const stockDisponible: number = motosEnStock ?? stockEstimado;
console.log('Stock estimado:', stockDisponible);