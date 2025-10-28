import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('redis-key')
  async getRedisKey(): Promise<string> {
    return await this.appService.getRedisKey()
  }

  @Post('redis-key')
  async setRedisKey(@Body() body: { value: string }) {
    return await this.appService.setRedisKey(body.value);
  }
}
