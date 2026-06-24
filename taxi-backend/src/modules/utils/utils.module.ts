import { Module } from '@nestjs/common';
import { GeopositionService } from './geoposition.service';
import { GeopositionGateway } from './geoposition.gateway';
import { RedisCacheService } from './redis-cache.service';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-yet';

@Module({
  imports: [
    CacheModule.registerAsync({
      useFactory: async () => ({
        store: await redisStore({
          socket: {
            host: process.env.REDIS_HOST || 'localhost',
            port: Number(process.env.REDIS_PORT) || 6379,
          },
          ttl: 5 * 60 * 1000,
        }),
      }),
    }),
  ],
  controllers: [],
  providers: [GeopositionService, GeopositionGateway, RedisCacheService],
  exports: [GeopositionService, RedisCacheService],
})
export class UtilsModule {}
