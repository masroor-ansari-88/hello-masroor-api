import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return {
      message: 'Hello Masroor Ansari CI/CD finally done',
      status: 'success',
      version: '1.0.0'
    }
  }
  // getHello(): string {
  //   return this.appService.getHello();
  // }
}
