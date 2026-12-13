import { Injectable } from '@nestjs/common';

@Injectable()
export class AppServiceMpCastanedaChristian {
  getHello(): string {
    return 'Bienvenido a Imperium Motors';
  }

  getHealth(): object {
    return {
      service: 'imperium-motors-api',
      autor: 'Christian Castañeda',
      version: '1.0.0',
    };
  }

  getMotos(): object {
    return {
      modelos: [
        { modelo: 'Honda CB125F', cilindrada: 125, categoria: 'Urbana' },
        { modelo: 'Yamaha FZ-S FI', cilindrada: 150, categoria: 'Deportiva' },
        { modelo: 'Yamaha XTZ150', cilindrada: 149, categoria: 'Doble propósito' },
      ],
    };
  }
}
