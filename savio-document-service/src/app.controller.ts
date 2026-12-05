import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // GET / : health check (service + database)
  @Get()
  getHealth() {
    return this.appService.getHealth();
  }
}
