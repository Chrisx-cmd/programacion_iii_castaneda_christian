import { Controller, Get } from '@nestjs/common';
import { AppServiceMpCastanedaChristian } from './app.service_mp_castaneda_christian';

@Controller()
export class AppControllerMpCastanedaChristian {
  constructor(
    private readonly appService: AppServiceMpCastanedaChristian,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth(): object {
    return this.appService.getHealth();
  }

  @Get('motos')
  getMotos(): object {
    return this.appService.getMotos();
  }
}
