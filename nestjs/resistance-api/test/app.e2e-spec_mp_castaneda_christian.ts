import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModuleMpCastanedaChristian } from '../src/app.module_mp_castaneda_christian';

describe('Imperium Motors e2e', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModuleMpCastanedaChristian],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Bienvenido a Imperium Motors');
  });

  it('/motos (GET)', () => {
    return request(app.getHttpServer())
      .get('/motos')
      .expect(200)
      .expect(({ body }) => {
        expect(body.modelos).toContainEqual(
          expect.objectContaining({ modelo: 'Honda CB125F' }),
        );
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
