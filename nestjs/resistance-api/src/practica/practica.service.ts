import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {
  saludar(nombre: string): any {
    return {
      mensaje: 'Consulta Exitosa',
      saludo: 'Hola estimado, ' + nombre,
    };
  }
  sumar(numero1: string, numero2: string): any {
    return {
      mensaje: 'Suma Exitosa',
      resultado: Number(numero1) + Number(numero2),
    };
  }
  calculadora(body: any): any {
    let numero1Number: number = Number(body.numero1);
    let numero2Number: number = Number(body.numero2);
    let resultado: number | null = null;

    if (body.operacion == 'suma') {
      resultado = numero1Number + numero2Number;
    } else if (body.operacion == 'resta') {
      resultado = numero1Number - numero2Number;
    } else if (body.operacion == 'multiplicacion') {
      resultado = numero1Number * numero2Number;
    } else if (body.operacion == 'division') {
      if (numero2Number != 0) {
        resultado = numero1Number / numero2Number;
      }
    }

    return {
      mensaje: 'Operación Exitosa',
      resultado: resultado ? resultado : 'Operacion Invalida',
    };
  }
  tablaMultiplicar(
    numero: string,
    hasta: string,
  ): Array<{ expresion: string; resultado: number }> {
    let numeroNumber: number = Number(numero);
    let hastaNumber: number = Number(hasta);
    const filas: Array<{ expresion: string; resultado: number }> = [];

    for (let i = 1; i <= hastaNumber; i++) {
      filas.push({
        expresion: `${numeroNumber}x${i}`,
        resultado: numeroNumber * i,
      });
    }

    return filas;
  }
  promedio(numeros: number[]): any {
    let suma: number = 0;

    for (let i = 0; i < numeros.length; i++) {
      suma += numeros[i];
    }

    return {
      mensaje: 'Operación exitosa',
      promedioCalculado: suma / numeros.length,
    };
  }
  area(base: string, altura: string): any {
    let baseNUmber: number = Number(base);
    let alturaNUmber: number = Number(altura);
    let area: number = (baseNUmber * alturaNUmber) / 2;
    return {
      mensaje: 'Operacion Exitosa',
      areaTriangulo: area,
    };
  }

  evaluarEstudiante(body: {
    nombre: string;
    apellido: string;
    edad: number;
    nota1: number;
    nota2: number;
    nota3: number;
  }): any {
    let nota1 = Number(body.nota1);
    let nota2 = Number(body.nota2);
    let nota3 = Number(body.nota3);
    let promedio = (nota1 + nota2 + nota3) / 3;
    let estado = promedio >= 8 ? 'Pasó la materia' : 'No pasó la materia';

    return {
      mensaje: 'Operación exitosa',
      estudiante: `${body.nombre} ${body.apellido}`,
      edad: Number(body.edad),
      promedio: Number(promedio.toFixed(2)),
      estado: estado,
    };
  }
  estadisticas(numeros: number[]) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
      throw new BadRequestException(
        'Envía un arreglo "numeros" con al menos un valor',
      );
    }
    if (numeros.some((n) => typeof n !== 'number' || Number.isNaN(n))) {
      throw new BadRequestException('Todos los elementos deben ser números');
    }

    const ordenados = [...numeros].sort((x, y) => x - y);
    const suma = numeros.reduce((acc, n) => acc + n, 0);
    const mitad = Math.floor(ordenados.length / 2);

    return {
      cantidad: numeros.length,
      suma,
      promedio: Number((suma / numeros.length).toFixed(2)),
      minimo: ordenados[0],
      maximo: ordenados[ordenados.length - 1],
      mediana:
        ordenados.length % 2 !== 0
          ? ordenados[mitad]
          : Number(((ordenados[mitad - 1] + ordenados[mitad]) / 2).toFixed(2)),
    };
  }

  // ── 6. FizzBuzz: lógica clásica, salida como arreglo ─────────────────
  fizzBuzz(hasta: number): string[] {
    if (hasta < 1 || hasta > 1000) {
      throw new BadRequestException('El límite debe estar entre 1 y 1000');
    }

    const salida: string[] = [];
    for (let i = 1; i <= hasta; i++) {
      if (i % 15 === 0) salida.push('FizzBuzz');
      else if (i % 3 === 0) salida.push('Fizz');
      else if (i % 5 === 0) salida.push('Buzz');
      else salida.push(String(i));
    }
    return salida;
  }

  // ── 7. Palíndromo: normalización de texto ────────────────────────────
  esPalindromo(texto: string): {
    original: string;
    normalizado: string;
    esPalindromo: boolean;
  } {
    const normalizado = texto
      .toLowerCase()
      .normalize('NFD') // separa la letra de su tilde
      .replace(/[̀-ͯ]/g, '') // elimina las tildes
      .replace(/[^a-z0-9]/g, ''); // elimina espacios y signos

    const invertido = [...normalizado].reverse().join('');

    return {
      original: texto,
      normalizado,
      esPalindromo: normalizado === invertido,
    };
  }
}
