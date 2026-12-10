import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Christian Castañeda';
  }
  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Christian Castañeda',
      version: '0.0.1'
    }
  }
}
