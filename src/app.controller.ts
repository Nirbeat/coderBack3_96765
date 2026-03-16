import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller("pruebas")
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get("saludo")
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("despedida")
  getGoodbye(): string {
    return this.appService.getGoodbye();
  }
}
