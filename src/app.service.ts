import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import type { Cache } from 'cache-manager';

@Injectable()
export class AppService {
  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) { }

  getHello(): string {
    return 'Hello World!';
  }

  async getRedisKey(): Promise<string> {
    const value = await this.cacheManager.get('test') as string;
    return value || 'No Value Found'
  }

  async setRedisKey(value: string): Promise<void> {
    try {
      await this.cacheManager.set('test', value);
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException('Failed to set Redis key')
    }
  }
}
