import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'
import { CacheModule } from '@nestjs/cache-manager';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RedisOptions } from './config/app-options.constants';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    CacheModule.registerAsync(RedisOptions)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
