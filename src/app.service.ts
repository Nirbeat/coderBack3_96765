import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'hola chicos como andan';
  }

  getGoodbye(): string {
    return "gracias por venir a mi charla TED";
  }
}
