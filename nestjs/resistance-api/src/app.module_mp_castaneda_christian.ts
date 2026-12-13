import { Module } from '@nestjs/common';
import { AppControllerMpCastanedaChristian } from './app.controller_mp_castaneda_christian';
import { AppServiceMpCastanedaChristian } from './app.service_mp_castaneda_christian';

@Module({
  controllers: [AppControllerMpCastanedaChristian],
  providers: [AppServiceMpCastanedaChristian],
})
export class AppModuleMpCastanedaChristian {}
