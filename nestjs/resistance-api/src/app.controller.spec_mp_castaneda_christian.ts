import { Test, TestingModule } from '@nestjs/testing';
import { AppControllerMpCastanedaChristian } from './app.controller_mp_castaneda_christian';
import { AppServiceMpCastanedaChristian } from './app.service_mp_castaneda_christian';

describe('AppControllerMpCastanedaChristian', () => {
  let appController: AppControllerMpCastanedaChristian;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppControllerMpCastanedaChristian],
      providers: [AppServiceMpCastanedaChristian],
    }).compile();

    appController = app.get<AppControllerMpCastanedaChristian>(
      AppControllerMpCastanedaChristian,
    );
  });

  it('should return the Imperium Motors greeting', () => {
    expect(appController.getHello()).toBe('Bienvenido a Imperium Motors');
  });

  it('should return moto models', () => {
    expect(appController.getMotos()).toEqual({
      modelos: expect.arrayContaining([
        expect.objectContaining({ modelo: 'Honda CB125F' }),
      ]),
    });
  });
});
