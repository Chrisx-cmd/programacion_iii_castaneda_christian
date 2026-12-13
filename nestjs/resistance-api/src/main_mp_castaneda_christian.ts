import { NestFactory } from '@nestjs/core';
import { AppModuleMpCastanedaChristian } from './app.module_mp_castaneda_christian';

async function bootstrap() {
  const app = await NestFactory.create(AppModuleMpCastanedaChristian);
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
